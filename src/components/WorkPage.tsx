import { GraduationCap, Heart, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function WorkPage() {
  const programs = [
    {
      icon: GraduationCap,
      title: "Education & Empowerment",
      description: "Providing scholarships, school supplies, and mentorship to students from low-income families. We believe education is the foundation for lasting change and work to ensure every child has access to quality learning opportunities.",
      image: "https://images.unsplash.com/photo-1666281269793-da06484657e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjbGFzc3Jvb20lMjBhZnJpY2F8ZW58MXx8fHwxNzYwMjcwNzIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      stats: "500+ students supported annually",
      color: "primary",
    },
    {
      icon: Heart,
      title: "Medical & Food Outreach",
      description: "Organizing free medical check-ups, food drives, and community feeding programs to support vulnerable groups. Our outreach missions bring essential healthcare and nutrition to communities in need across Ghana.",
      image: "https://images.unsplash.com/photo-1758205307876-334bb810a63a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaGVhbHRoY2FyZSUyMG91dHJlYWNofGVufDF8fHx8MTc2MDI3MDcyMnww&ixlib=rb-4.1.0&q=80&w=1080",
      stats: "2,000+ families served monthly",
      color: "secondary",
    },
    {
      icon: Users,
      title: "Youth Development Programs",
      description: "Creating training and leadership opportunities that equip young people for a brighter future. Through mentorship, skills training, and empowerment initiatives, we help youth discover their potential and purpose.",
      image: "https://images.unsplash.com/photo-1759922378187-11a435837df8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMG1lbnRvcnNoaXAlMjBsZWFkZXJzaGlwfGVufDF8fHx8MTc2MDI3MDcyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      stats: "300+ young leaders trained",
      color: "primary",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-background py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="text-primary text-sm tracking-wider mb-6">OUR PROGRAMS</p>
          <h1 className="text-[3rem] md:text-[5rem] leading-tight max-w-4xl">
            Transforming communities through strategic action
          </h1>
        </div>
      </section>

      {/* Programs */}
      <section className="pb-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="space-y-32">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Image */}
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="relative">
                    <div className={`absolute -top-8 ${index % 2 === 0 ? "-right-8" : "-left-8"} w-32 h-32 ${
                      program.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                    } rounded-full blur-3xl`}></div>
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                      <ImageWithFallback
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl ${
                      program.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                    } mb-8`}
                  >
                    <program.icon
                      className={`w-10 h-10 ${
                        program.color === "primary" ? "text-primary" : "text-secondary"
                      }`}
                    />
                  </div>
                  
                  <h2 className="text-[2.5rem] md:text-[3.5rem] leading-tight mb-6">
                    {program.title}
                  </h2>
                  
                  <p className="text-muted-foreground text-[1.125rem] leading-relaxed mb-6">
                    {program.description}
                  </p>
                  
                  <div
                    className={`inline-block px-6 py-3 rounded-full ${
                      program.color === "primary"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary/10 text-secondary"
                    }`}
                  >
                    {program.stats}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-primary text-white py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-[2.5rem] md:text-[4rem] leading-tight mb-6">
              Our Impact in Numbers
            </h2>
            <p className="text-[1.125rem] opacity-95 max-w-2xl mx-auto">
              Real results from real commitment to community transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-[4rem] md:text-[5rem] mb-4">5,000+</div>
              <p className="text-[1.25rem] opacity-95">Lives Impacted</p>
            </div>
            <div>
              <div className="text-[4rem] md:text-[5rem] mb-4">1,200+</div>
              <p className="text-[1.25rem] opacity-95">Students Supported</p>
            </div>
            <div>
              <div className="text-[4rem] md:text-[5rem] mb-4">50+</div>
              <p className="text-[1.25rem] opacity-95">Active Programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-white py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12 text-center">
          <div className="text-primary text-[5rem] leading-none mb-8">"</div>
          <p className="text-[1.75rem] md:text-[2.25rem] leading-snug mb-8">
            We believe in transforming communities through love, compassion, and strategic action. Our work extends beyond immediate relief to create lasting change.
          </p>
          <p className="text-muted-foreground text-[1.125rem]">
            — PDKODM Foundation Mission
          </p>
        </div>
      </section>
    </div>
  );
}
