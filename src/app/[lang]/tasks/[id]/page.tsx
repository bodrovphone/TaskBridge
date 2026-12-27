import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TaskDetailContent from "./components/task-detail-content";
import { TaskService } from "@/server/tasks/task.service";
import { getActiveTaskCutoffIso } from "@/lib/utils/task-permissions";
import { generateCanonicalUrl } from "@/lib/utils/seo";
import { validateLocale } from "@/lib/utils/locale-detection";
import type { SupportedLocale } from "@/lib/constants/locales";

/**
 * ISR Configuration - Incremental Static Regeneration
 *
 * Pages cached and revalidated every 1 hour.
 * 99% of users get instant page loads from cache.
 * Database queries reduced by ~99%.
 *
 * @todo Implement on-demand revalidation when tasks are edited for instant updates
 */
export const revalidate = 3600

interface TaskDetailPageProps {
 params: Promise<{
  id: string;
  lang: string;
 }>;
}

/**
 * Fetch similar tasks based on category
 * Uses direct Supabase query (more efficient than HTTP fetch)
 */
async function fetchSimilarTasks(category: string, excludeId: string, limit: number = 3) {
 try {
  const { createAdminClient } = await import('@/lib/supabase/server');
  const supabase = createAdminClient();

  const { data: tasks, error } = await supabase
   .from('tasks')
   .select(`
    id,
    title,
    description,
    category,
    subcategory,
    city,
    budget_type,
    budget_min,
    budget_max,
    urgency,
    status,
    photo_urls,
    created_at
   `)
   .eq('status', 'open')
   .eq('category', category)
   .gte('created_at', getActiveTaskCutoffIso())
   .neq('id', excludeId)
   .order('created_at', { ascending: false })
   .limit(limit);

  if (error) {
   console.warn('Failed to fetch similar tasks:', error.message);
   return [];
  }

  return (tasks || []).map(task => ({
   id: task.id,
   title: task.title,
   description: task.description,
   category: task.category,
   subcategory: task.subcategory,
   city: task.city,
   budget_type: task.budget_type,
   budget_min_bgn: task.budget_min,
   budget_max_bgn: task.budget_max,
   urgency: task.urgency,
   status: task.status,
   images: task.photo_urls,
   created_at: task.created_at,
  }));
 } catch (error) {
  console.error('Error fetching similar tasks:', error);
  return [];
 }
}

export async function generateMetadata({ params }: TaskDetailPageProps): Promise<Metadata> {
 const { id, lang } = await params;
 const locale = validateLocale(lang) as SupportedLocale;
 const taskService = new TaskService();
 const result = await taskService.getTaskDetail(id);

 if (!result.success || !result.data?.task) {
  return {
   title: 'Task Not Found',
   robots: { index: false, follow: false },
  };
 }

 const task = result.data.task;
 const canonicalIdentifier = task.slug || task.id;
 const displayTitle = locale === 'bg' && task.title_bg ? task.title_bg : task.title;
 const rawDescription = (locale === 'bg' && task.description_bg ? task.description_bg : task.description) || '';
 const metaDescription = rawDescription.slice(0, 155).trim();
 const isSeedOrSpam =
  task.cancellation_reason === 'seed-data-cleanup-2026-04-30' ||
  task.cancellation_reason === 'Spam/advertisement task removed by admin';

 return {
  title: displayTitle,
  description: metaDescription || undefined,
  alternates: {
   canonical: generateCanonicalUrl(locale, `/tasks/${canonicalIdentifier}`),
  },
  robots: isSeedOrSpam
   ? { index: false, follow: true }
   : undefined,
  openGraph: {
   title: `${displayTitle} | Trudify`,
   description: metaDescription || undefined,
   url: generateCanonicalUrl(locale, `/tasks/${canonicalIdentifier}`),
   type: 'website',
  },
 };
}

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
 const { id, lang } = await params;

 let taskData;
 let similarTasks: Awaited<ReturnType<typeof fetchSimilarTasks>> = [];

 try {
  // Fetch task directly via service (no HTTP round-trip)
  // Pass no viewerId for ISR — public view cached, client handles ownership
  const taskService = new TaskService();
  const result = await taskService.getTaskDetail(id);

  if (!result.success) {
   console.error('Failed to fetch task:', result.error);
   notFound();
  }

  taskData = result.data.task;

  // Fetch similar tasks (sequential — needs category from task)
  similarTasks = await fetchSimilarTasks(
   taskData.category || 'other',
   id,
   2
  );
 } catch (error) {
  console.error('Error in TaskDetailPage:', error);
  throw error;
 }

 // Preload the first task image from the server component so the browser
 // gets fetchpriority=high immediately — before JS hydrates the client gallery.
 const firstImage = Array.isArray(taskData.images) ? taskData.images[0] : null;
 const encodedFirstImage = firstImage ? encodeURIComponent(firstImage) : null;

 return (
  <>
   {encodedFirstImage && (
    <link
     rel="preload"
     as="image"
     imageSrcSet={[
      `/_next/image?url=${encodedFirstImage}&w=640&q=60 640w`,
      `/_next/image?url=${encodedFirstImage}&w=750&q=60 750w`,
      `/_next/image?url=${encodedFirstImage}&w=828&q=60 828w`,
      `/_next/image?url=${encodedFirstImage}&w=1080&q=60 1080w`,
      `/_next/image?url=${encodedFirstImage}&w=1200&q=60 1200w`,
     ].join(', ')}
     imageSizes="(max-width: 768px) 100vw, (max-width: 1280px) 66vw, 800px"
     fetchPriority="high"
    />
   )}
   <TaskDetailContent
    task={taskData}
    similarTasks={similarTasks}
    lang={lang}
   />
  </>
 );
}
