import ContributorSidebar from '@/components/layout/ContributorSidebar'

export default function ContributorLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#0E0E0D]">
      <ContributorSidebar />
      <main className="flex-1 min-w-0 pt-14 md:pt-0 md:ml-64 min-h-screen">{children}</main>
    </div>
  )
}
