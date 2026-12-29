import { Calendar, MapPin, MessageSquare, Users } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SampleNotice } from "@/components/sample-notice"

const discussions = [
  {
    title: "How can blockchain help farmers in Northern Nigeria?",
    content:
      "I'm interested in learning how blockchain technology could help small-scale farmers in our region. Does anyone have ideas to share?",
    place: "Kano",
    tags: ["Agriculture", "Use Cases"],
  },
  {
    title: "Offline learning resources for rural communities",
    content:
      "I'm working with a community in a rural area with limited internet access. What are the best ways to share learning materials offline?",
    place: "Kaduna",
    tags: ["Education", "Offline Learning"],
  },
  {
    title: "Cryptocurrency regulations in Nigeria",
    content: "Where can I read the current rules for cryptocurrencies in Nigeria? I'm trying to understand what's allowed.",
    place: "Sokoto",
    tags: ["Regulation", "Cryptocurrency"],
  },
]

const events = [
  { title: "Blockchain Workshop for Beginners", description: "A first hands-on session", place: "Kano", type: "In person" },
  { title: "Blockchain in Agriculture", description: "A talk about farm supply chains", place: "Online", type: "Online" },
  { title: "Local Problems Hackathon", description: "A weekend of building", place: "Kaduna", type: "In person" },
]

const groups = [
  { name: "Blockchain for Agriculture", description: "Supply chains and farm records" },
  { name: "Northern Nigeria Developers", description: "People who write contracts and apps" },
  { name: "Blockchain Education Network", description: "Teachers and trainers" },
  { name: "Women in Blockchain", description: "Support for women in the field" },
]

export default function CommunityPage() {
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-2">Community</h1>
      <p className="text-muted-foreground mb-6">How a meeting place for learners could look</p>
      <SampleNotice>
        The posts, events and groups are examples. There is no server behind this page, so nobody can post or join yet.
      </SampleNotice>

      <Tabs defaultValue="discussions">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="discussions">
            <MessageSquare className="mr-2 h-4 w-4 hidden sm:block" />
            Discussions
          </TabsTrigger>
          <TabsTrigger value="events">
            <Calendar className="mr-2 h-4 w-4 hidden sm:block" />
            Events
          </TabsTrigger>
          <TabsTrigger value="groups">
            <Users className="mr-2 h-4 w-4 hidden sm:block" />
            Groups
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discussions" className="mt-6 space-y-6">
          {discussions.map((item, index) => (
            <Card key={item.title}>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Avatar>
                    <AvatarFallback>{index + 1}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Sample learner {index + 1}</p>
                    <p className="text-xs text-muted-foreground flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {item.place}
                    </p>
                  </div>
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>{item.content}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="events" className="mt-6 space-y-6">
          {events.map((event) => (
            <Card key={event.title}>
              <CardHeader>
                <div className="flex justify-between">
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                  <Badge variant="outline">{event.type}</Badge>
                </div>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                {event.place}, no date
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="groups" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((group) => (
            <Card key={group.name}>
              <CardHeader>
                <CardTitle className="text-lg">{group.name}</CardTitle>
                <CardDescription>{group.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
