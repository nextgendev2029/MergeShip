import MaintainerSidebar from '@/components/layout/MaintainerSidebar'

export default function MaintainerLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#0E0E0D]">
      <MaintainerSidebar />
      <main className="flex-1 min-w-0 pt-14 md:pt-0 md:ml-64 min-h-screen">{children}</main>
    </div>
  )
}
