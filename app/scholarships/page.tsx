import { Award } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SampleNotice } from "@/components/sample-notice"

const scholarships = [
  {
    title: "Developer Grant",
    description: "For learners who want to write smart contracts",
    requirements: ["Finish Smart Contracts Explained", "Share a small tested contract"],
  },
  {
    title: "Community Teaching Grant",
    description: "For people who teach beginners in their own town",
    requirements: ["Finish two beginner courses", "Send a plan for a group lesson"],
  },
  {
    title: "Field Research Grant",
    description: "For learners who study a real problem before they build",
    requirements: ["Finish Blockchain for Agriculture", "Describe the problem and how you would measure it"],
  },
]

export default function ScholarshipsPage() {
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-2">Scholarships</h1>
      <p className="text-muted-foreground mb-6">How funding for learners could be shown</p>
      <SampleNotice>There is no scholarship fund. Nobody can apply or pay here.</SampleNotice>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scholarships.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <Award className="h-6 w-6 text-primary" />
              </div>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-1">Possible requirements:</p>
              <ul className="list-disc pl-5 text-sm">
                {item.requirements.map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
