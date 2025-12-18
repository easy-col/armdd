"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  X,
  Calendar,
  MapPin,
  Users,
  Trophy,
  Target,
  Code2,
  DollarSign,
  Award,
  Zap,
  Brain,
  Globe,
  Shield,
} from "lucide-react"

export default function HackathonPage() {
  const [showModal, setShowModal] = useState(false)

  // Show modal on initial page load
  useEffect(() => {
    setShowModal(true)
  }, [])

  const handleJoinClick = (e: React.FormEvent) => {
    e.preventDefault()
    setShowModal(true)
  }

  const teamMembers = [
    {
      name: "Shivansh Verma",
      role: "Backend Developer",
      initials: "SV",
      location: "Hamirpur,India",
      skills: ["React","Git","Node"],

    },
    {
      name: "Prince Trivedi",
      role: "Database Engineer",
      initials: "PT",
      location: "Hamirpur",
      skills: ["MongoDB", "Node.js", "Django"],

    },
    {
      name: "Raj Somvanshi",
      role: "Python Developer",
      initials: "RS",
      location: "Hardoi",
      skills: ["Machine Learning", "Python", "Azure"],

    },
    {
      name: "Ayush Raj",
      role: "Frontend Developer",
      initials: "AR",
      location: "Hamirpur",
      skills: ["UI/UX", "Frontend"],

    },
  ]

  const techStack = [
    "Node.js",
    "React",
    "PinkPUCI",
    "Cosmos DB",
    "Microsoft Graph API",
    "MongoDB",
      "Django"
  ]

  const prizes = [
    {
      place: "1st Place",
      amount: "$50,000",
      icon: Trophy,
      description: "Grand Prize + Azure Credits",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      place: "2nd Place",
      amount: "$25,000",
      icon: Award,
      description: "Runner-up + Azure Credits",
      color: "text-gray-600",
      bgColor: "bg-gray-50",
    },
    {
      place: "3rd Place",
      amount: "$15,000",
      icon: Target,
      description: "Third Place + Azure Credits",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  const challengeTracks = [
    {
      name: "AI & Intelligent Applications",
      icon: Brain,
      description:
        "Build innovative solutions using Azure OpenAI, Cognitive Services, and Machine Learning capabilities",
      examples: "Chatbots, content generation, intelligent search, predictive analytics",
    },
    {
      name: "Cloud Infrastructure & DevOps",
      icon: Zap,
      description: "Create tools and platforms that improve developer productivity and cloud infrastructure management",
      examples: "CI/CD automation, monitoring dashboards, infrastructure as code",
    },
    {
      name: "Enterprise Solutions",
      icon: Globe,
      description:
        "Develop business applications that solve real enterprise challenges using Microsoft 365 and Power Platform",
      examples: "Workflow automation, business intelligence, collaboration tools",
    },
    {
      name: "Security & Compliance",
      icon: Shield,
      description: "Build solutions that enhance cybersecurity, data protection, and regulatory compliance",
      examples: "Threat detection, identity management, compliance monitoring",
    },
  ]

  return (
    <div className="min-h-screen bg-[#f3f2f1]">
      {/* Header */}
      <header className="border-b border-[#e1dfdd] bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[#0078d4]">
                <svg viewBox="0 0 23 23" className="h-7 w-7" fill="white" xmlns="http://www.w3.org/2000/svg">
                  <rect width="11" height="11" />
                  <rect x="12" width="11" height="11" />
                  <rect y="12" width="11" height="11" />
                  <rect x="12" y="12" width="11" height="11" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-[#323130] sm:text-2xl">Microsoft</h1>
                <p className="text-sm text-[#605e5c]">Global Hackathon 2026</p>
              </div>
            </div>
            <div className="hidden items-center gap-6 text-sm font-medium text-[#605e5c] sm:flex">
              <a href="#teams" className="hover:text-[#0078d4]">
                Teams
              </a>
              <a href="#schedule" className="hover:text-[#0078d4]">
                Schedule
              </a>
              <a href="#prizes" className="hover:text-[#0078d4]">
                Prizes
              </a>
              <a href="#tracks" className="hover:text-[#0078d4]">
                Tracks
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0078d4] to-[#005a9e] text-white">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4" />
            <span className="font-medium">January 24-26, 2026</span>
            <span className="mx-2">•</span>
            <MapPin className="h-4 w-4" />
            <span>Chandigarh</span>
          </div>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-balance sm:text-4xl lg:text-5xl">
            Build the Future with Azure AI
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-50">
            Join Microsoft's premier annual hackathon. Three days of innovation, collaboration, and building
            cutting-edge solutions with Azure's most powerful AI and cloud technologies.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-sm bg-white/10 px-4 py-2 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Users className="h-4 w-4" />
                <span>500+ Participants</span>
              </div>
            </div>
            <div className="rounded-sm bg-white/10 px-4 py-2 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Trophy className="h-4 w-4" />
                <span>$100K in Prizes</span>
              </div>
            </div>
            <div className="rounded-sm bg-white/10 px-4 py-2 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Target className="h-4 w-4" />
                <span>4 Challenge Tracks</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Team Overview Card */}
        <Card className="mb-6 overflow-hidden border border-[#e1dfdd] bg-white shadow-sm">
          <div className="border-l-4 border-l-[#0078d4] bg-gradient-to-r from-blue-50/50 to-transparent p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <h2 className="text-2xl font-semibold text-[#323130]">NIT-Hamirpur TEAM 7</h2>
                  <span className="rounded-sm bg-[#fde7e9] px-2.5 py-1 text-xs font-semibold text-[#a4262c]">
                    TEAM FULL
                  </span>
                </div>
                <p className="mb-1 text-sm text-[#605e5c]">Full-Stack Division</p>
                <div className="flex items-center gap-2 text-sm text-[#8a8886]">
                  <Code2 className="h-4 w-4" />
                  <span>Track: AI & Intelligent Applications</span>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-sm bg-[#f3f2f1] px-4 py-2">
                <Users className="h-5 w-5 text-[#0078d4]" />
                <div>
                  <p className="text-xs text-[#605e5c]">Team Capacity</p>
                  <p className="font-semibold text-[#323130]">4 / 4 Members</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-[#323130]">Project Focus</h3>
                <p className="text-sm leading-relaxed text-[#605e5c]">
                  Building an app in the education space which would modernize studying and the way we look and learn things and totally change how we study in the big 2025.
                </p>
              </div>
              <div className="rounded-sm bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-[#323130]">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, i) => (
                    <span key={i} className="rounded-sm bg-[#f3f2f1] px-2 py-1 text-xs text-[#605e5c]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Team Members Section */}
        <section className="mb-6">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-[#0078d4]" />
            <h3 className="text-lg font-semibold text-[#323130]">Team Members</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="border border-[#e1dfdd] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0078d4] to-[#005a9e] text-xl font-semibold text-white shadow-sm">
                    {member.initials}
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-[#323130]">{member.name}</h4>
                  <p className="mt-1 text-sm text-[#605e5c]">{member.role}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#8a8886]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{member.location}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#8a8886]">{} years at Microsoft</p>
                  <div className="mt-3 flex w-full flex-wrap justify-center gap-1.5">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="rounded-sm bg-blue-50 px-2 py-0.5 text-xs font-medium text-[#0078d4]">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-xs">


                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-6" id="prizes">
          <div className="mb-4 flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-[#0078d4]" />
            <h3 className="text-lg font-semibold text-[#323130]">Prize Pool</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {prizes.map((prize, index) => {
              const Icon = prize.icon
              return (
                <Card
                  key={index}
                  className="border border-[#e1dfdd] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className={`mb-3 inline-flex rounded-sm ${prize.bgColor} p-2`}>
                    <Icon className={`h-6 w-6 ${prize.color}`} />
                  </div>
                  <h4 className="mb-1 text-xl font-semibold text-[#323130]">{prize.place}</h4>
                  <p className="mb-2 text-2xl font-bold text-[#0078d4]">{prize.amount}</p>
                  <p className="text-sm text-[#605e5c]">{prize.description}</p>
                </Card>
              )
            })}
          </div>
          <Card className="mt-4 border border-[#e1dfdd] bg-gradient-to-r from-blue-50/50 to-transparent p-4">
            <p className="text-sm text-[#605e5c]">
              <span className="font-semibold text-[#323130]">Additional Prizes:</span> Each track winner receives
              $10,000 + $25,000 in Azure credits. All participants get access to Microsoft Learn modules and
              certification vouchers.
            </p>
          </Card>
        </section>

        <section className="mb-6" id="tracks">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-[#0078d4]" />
            <h3 className="text-lg font-semibold text-[#323130]">Challenge Tracks</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {challengeTracks.map((track, index) => {
              const Icon = track.icon
              return (
                <Card
                  key={index}
                  className="border border-[#e1dfdd] bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-3 flex items-start gap-3">
                    <div className="rounded-sm bg-blue-50 p-2">
                      <Icon className="h-5 w-5 text-[#0078d4]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1 font-semibold text-[#323130]">{track.name}</h4>
                      <p className="text-sm leading-relaxed text-[#605e5c]">{track.description}</p>
                      <div className="mt-3 rounded-sm bg-[#f3f2f1] p-2">
                        <p className="text-xs text-[#8a8886]">
                          <span className="font-semibold text-[#605e5c]">Examples:</span> {track.examples}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Event Details */}
        <section className="mb-6 lg:col-span-2">
          <Card className="border border-[#e1dfdd] bg-white p-5 shadow-sm">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#323130]">
              <Calendar className="h-5 w-5 text-[#0078d4]" />
              Event Schedule
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-sm bg-[#f3f2f1] p-3">
                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#0078d4]" />
                <div className="flex-1">
                  <p className="font-medium text-[#323130]">Day 1: Kickoff & Team Formation</p>
                  <p className="text-sm text-[#605e5c]">
                    January 24, 9:00 AM PT - Keynote from Microsoft CVP, Azure AI demos, project ideation
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-sm bg-[#f3f2f1] p-3">
                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#0078d4]" />
                <div className="flex-1">
                  <p className="font-medium text-[#323130]">Day 2: Build Sprint & Mentor Sessions</p>
                  <p className="text-sm text-[#605e5c]">
                    January 25, All Day - Intensive development, 1-on-1 technical mentorship, API workshops
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-sm bg-[#f3f2f1] p-3">
                <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#0078d4]" />
                <div className="flex-1">
                  <p className="font-medium text-[#323130]">Day 3: Final Presentations & Awards</p>
                  <p className="text-sm text-[#605e5c]">
                    January 26, 9:00 AM PT - Team demos, judging panel reviews, winner announcements
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#e1dfdd] bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-[#605e5c]">© 2026 Microsoft Corporation. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-[#605e5c]">
              <a href="#" className="hover:text-[#0078d4]">
                Privacy
              </a>
              <a href="#" className="hover:text-[#0078d4]">
                Terms of Use
              </a>
              <a href="#" className="hover:text-[#0078d4]">
                Code of Conduct
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <Card className="relative w-full max-w-md border border-[#e1dfdd] bg-white shadow-2xl">
            <div className="border-b border-[#e1dfdd] bg-[#f3f2f1] px-6 py-4">
              <button
                onClick={() => setShowModal(false)}
                className="absolute right-4 top-4 rounded-sm text-[#605e5c] transition-colors hover:bg-[#e1dfdd] hover:text-[#323130] p-1"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <h2 className="text-xl font-semibold text-[#323130]">Team Registration Closed</h2>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3 rounded-sm bg-[#fde7e9] p-4">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#a4262c] text-xs font-bold text-white">
                  !
                </div>
                <div>
                  <p className="font-semibold text-[#323130]">Maximum Capacity Reached</p>
                  <p className="mt-1 text-sm text-[#605e5c]">
                    The Azure Innovators team has reached its maximum limit of 4 members and is no longer accepting new
                    registrations.
                  </p>
                </div>
              </div>

              <div className="rounded-sm bg-[#f3f2f1] p-4">
                <p className="mb-2 font-semibold text-[#323130]">Alternative Options:</p>
                <ul className="space-y-1.5 text-sm text-[#605e5c]">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0078d4]" />
                    <span>Browse other available teams in the team directory</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0078d4]" />
                    <span>Create your own team and invite colleagues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0078d4]" />
                    <span>Contact the organizers for waitlist options</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-[#e1dfdd] bg-[#faf9f8] px-6 py-4">
              <Button
                onClick={() => setShowModal(false)}
                className="w-full bg-[#0078d4] font-semibold text-white hover:bg-[#106ebe]"
              >
                Understood
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
