'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Briefcase, ArrowRight } from 'lucide-react'
import { CreateTaskForm } from './components/create-task-form'
import { ReopenBanner } from './components/reopen-banner'
import { useAuth } from '@/features/auth'
import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { getMainCategoryById, getSubcategoryBySlug } from '@/features/categories'
import { getCityBySlug } from '@/features/cities'

export default function CreateTaskContent() {
 const t = useTranslations()
 const { user, loading } = useAuth()
 const params = useParams()
 const searchParams = useSearchParams()
 const lang = (params?.lang as string) || 'bg'

 // Check for reopen query params
 const reopenParam = searchParams.get('reopen')
 const originalTaskId = searchParams.get('originalTaskId')
 const isReopening = Boolean(reopenParam === 'true' && originalTaskId && user)

 // Reopen task state
 const [originalTask, setOriginalTask] = useState<any>(null)
 const [fetchedReopenId, setFetchedReopenId] = useState<string | null>(null)
 const taskLoading = isReopening && fetchedReopenId !== originalTaskId

 // Check for invitation query params
 const inviteProfessionalId = searchParams.get('inviteProfessionalId')
 const inviteProfessionalName = searchParams.get('inviteProfessionalName')
 const isInviting = Boolean(inviteProfessionalId && user)
 const invitedProfessional = useMemo(
  () =>
   isInviting
    ? {
       id: inviteProfessionalId!,
       name: inviteProfessionalName || '',
      }
    : null,
  [isInviting, inviteProfessionalId, inviteProfessionalName]
 )

 // Check for SEO / CTA prefill query params (?category=...&subcategory=...&city=...)
 const categoryParam = searchParams.get('category') || ''
 const subcategoryParam = searchParams.get('subcategory') || ''
 const cityParam = searchParams.get('city') || ''

 const prefillData = useMemo(() => {
  const validSub = subcategoryParam ? getSubcategoryBySlug(subcategoryParam) : undefined
  const validMain = categoryParam ? getMainCategoryById(categoryParam) : undefined
  // Also allow passing a subcategory slug via ?category=electrician
  const subFromCategoryParam = !validMain && categoryParam ? getSubcategoryBySlug(categoryParam) : undefined
  const resolvedSub = validSub || subFromCategoryParam
  const resolvedCategory = resolvedSub?.mainCategoryId || validMain?.slug || ''
  const resolvedSubcategory = resolvedSub?.slug || ''
  const validCity = cityParam ? getCityBySlug(cityParam) : undefined
  const resolvedCity = validCity?.slug || ''

  if (!resolvedCategory && !resolvedSubcategory && !resolvedCity) {
   return undefined
  }

  return {
   category: resolvedCategory,
   subcategory: resolvedSubcategory,
   city: resolvedCity,
  }
 }, [categoryParam, subcategoryParam, cityParam])

 const proProfileHref = user
  ? `/${lang}/profile/professional`
  : `/${lang}/register?intent=professional`

 // Fetch original task if reopening
 useEffect(() => {
  if (!isReopening || !originalTaskId) return
  let cancelled = false

  fetch(`/api/tasks/${originalTaskId}`, {
   credentials: 'include',
  })
   .then((res) => res.json())
   .then((data) => {
    if (cancelled) return
    if (data && !data.error) {
     const taskData = data.task || data
     const formData = {
      title: taskData.title || '',
      description: taskData.description || '',
      category: taskData.category || '',
      subcategory: taskData.subcategory || '',
      city: taskData.location?.city || taskData.city || '',
      neighborhood: taskData.location?.neighborhood || taskData.neighborhood || '',
      requirements: taskData.requirements || '',
      budgetType: taskData.budgetType || 'unclear',
      budgetMin: taskData.budgetMin || taskData.budget || null,
      budgetMax: taskData.budgetMax || null,
      urgency: 'flexible',
      deadline: undefined,
      images: taskData.images || taskData.photoUrls || [],
     }
     setOriginalTask(formData)
    }
   })
   .catch((error) => {
    console.error('Failed to fetch original task:', error)
   })
   .finally(() => {
    if (!cancelled) {
     setFetchedReopenId(originalTaskId)
    }
   })

  return () => {
   cancelled = true
  }
 }, [isReopening, originalTaskId])

 // Check for OAuth restore flow (?restore=true)
 const restoreParam = searchParams.get('restore')

 // Show loading only during restore flow (waiting for auth to resolve)
 if (restoreParam === 'true' && loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">{t('loading')}</p>
      </div>
    </div>
  )
 }

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-6 sm:py-10 overflow-x-hidden">
   <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-hidden">
    {/* Hero Section */}
    <div className="text-center mb-4 sm:mb-8">
     <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 sm:mb-4 pb-2 leading-tight">
      {t('createTask.pageTitle')}
     </h1>
    </div>

    {/* Specialist Role Switch Banner - guides pros offering services to Specialist Profile instead of posting job-seeker tasks */}
    {!isReopening && !isInviting && (
     <div className="mb-6 rounded-2xl border border-indigo-200 bg-white/90 shadow-sm px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-start gap-3">
       <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 flex-shrink-0 mt-0.5">
        <Briefcase className="w-5 h-5" />
       </div>
       <div>
        <p className="text-sm sm:text-base font-semibold text-gray-900">
         {t('createTask.proSwitchBanner.title')}
        </p>
        <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
         {t('createTask.proSwitchBanner.body')}
        </p>
       </div>
      </div>
      <Link
       href={proProfileHref}
       onClick={() => {
        if (typeof window !== 'undefined') {
         localStorage.setItem('trudify_registration_intent', 'professional')
        }
       }}
       className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors flex-shrink-0"
      >
       <span>{t('createTask.proSwitchBanner.cta')}</span>
       <ArrowRight className="w-4 h-4" />
      </Link>
     </div>
    )}

    {/* Reopen Banner */}
    {isReopening && originalTask && originalTask.title && (
      <ReopenBanner originalTaskTitle={originalTask.title} />
    )}

    {/* Form - No outer card, each section has its own card */}
    <div className="space-y-6 mb-12">
     {taskLoading ? (
      <div className="text-center py-12">
       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
       <p className="text-gray-600">{t('loading')}</p>
      </div>
     ) : (
      <CreateTaskForm
        initialData={isReopening ? originalTask : prefillData}
        isReopening={isReopening}
        inviteProfessionalId={isInviting ? invitedProfessional?.id : undefined}
        restoreAndSubmit={restoreParam === 'true'}
        key={
         isReopening && originalTask
          ? 'reopen'
          : isInviting
          ? 'invite'
          : restoreParam === 'true'
          ? 'restore'
          : prefillData
          ? `prefill-${prefillData.category}-${prefillData.subcategory}-${prefillData.city}`
          : 'create'
        }
      />
     )}
    </div>
   </div>
  </div>
 )
}
