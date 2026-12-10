import { Badge } from "@/components/ui/badge"

export function StatusBadge({ published }: { published: boolean }) {
  return published ? (
    <Badge className="bg-success-soft text-success-text" variant="secondary">
      Eʼlon qilingan
    </Badge>
  ) : (
    <Badge variant="secondary">Qoralama</Badge>
  )
}
