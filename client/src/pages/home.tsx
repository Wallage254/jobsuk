import { useQuery } from "@tanstack/react-query";
import { Job } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JobCard } from "@/components/job-card";
import { Search } from "lucide-react";
import { Link } from "wouter";
import { UK_LOCATIONS } from "@/lib/constants";
import { useState } from "react";

export default function Home() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchLocation, setSearchLocation] = useState("All UK Locations");

  const { data: featuredJobs, isLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs", { featured: true }],
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchKeyword.trim()) params.set("keyword", searchKeyword.trim());
    if (searchLocation !== "All UK Locations") params.set("location", searchLocation);
    
    window.location.href = `/jobs?${params.toString()}`;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-uk-blue to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Find Your Perfect Career in the UK</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">Discover thousands of opportunities across Britain</p>
          
          {/* Quick Search */}
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <Input
                  type="text"
                  placeholder="Job title, company, or keywords"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="h-12 text-gray-900"
                />
              </div>
              <div>
                <Select value={searchLocation} onValueChange={setSearchLocation}>
                  <SelectTrigger className="h-12 text-gray-900">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {UK_LOCATIONS.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Button onClick={handleSearch} className="w-full h-12 bg-uk-red hover:bg-uk-red/90">
                  <Search className="h-4 w-4 mr-2" />
                  Search Jobs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Opportunities</h2>
            <p className="text-gray-600">Hand-picked positions from top UK employers</p>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 rounded-lg h-64"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredJobs?.slice(0, 6).map((job) => (
                <JobCard key={job.id} job={job} featured />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/jobs">
              <Button className="bg-uk-red hover:bg-uk-red/90 text-white font-semibold py-3 px-8">
                View All Jobs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-uk-blue mb-2">12,450+</div>
              <div className="text-gray-600">Active Jobs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-uk-blue mb-2">8,920+</div>
              <div className="text-gray-600">Companies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-uk-blue mb-2">156,000+</div>
              <div className="text-gray-600">Job Seekers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-uk-blue mb-2">98.5%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
