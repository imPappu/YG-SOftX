import { NextResponse } from "next/server";

export async function GET() {
  const projects = [
    {
      id: 1,
      title: "Neural Engine X",
      category: "AI & Machine Learning",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "Quantum Cloud",
      category: "Cloud Infrastructure",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "BioSync App",
      category: "Mobile Health",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return NextResponse.json(projects);
}
