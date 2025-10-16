"use client"

interface SidebarWidgetProps {
  title: string
  items: Array<{
    label: string
    count: string
  }>
}

export function SidebarWidget({ title, items }: SidebarWidgetProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
      <h3 className="font-semibold text-foreground mb-4">{title}</h3>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="hover:bg-background p-2 rounded cursor-pointer transition">
            <p className="font-medium text-foreground text-sm">{item.label}</p>
            <p className="text-xs text-muted-foreground">{item.count}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
