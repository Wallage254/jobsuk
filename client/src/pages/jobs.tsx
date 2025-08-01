import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Job } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JobCard } from "@/components/job-card";
import { Search, Filter } from "lucide-react";
import { UK_LOCATIONS, JOB_CATEGORIES } from "@/lib/constants";

export default function Jobs() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("All UK Locations");
  const [category, setCategory] = useState("All Categories");
  const [sortBy, setSortBy] = useState("relevance");

  const { data: jobs, isLoading, refetch } = useQuery<Job[]>({
    queryKey: ["/api/jobs", { 
      keyword: keyword.trim() || undefined,
      location: location !== "All UK Locations" ? location : undefined,
      category: category !== "All Categories" ? category : undefined,
    }],
  });

  const handleSearch = () => {
    refetch();
  };

  const handleClearFilters = () => {
    setKeyword("");
    setLocation("All UK Locations");
    setCategory("All Categories");
    setSortBy("relevance");
  };

  const sortedJobs = jobs ? [...jobs].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
      case "company":
        return a.company.localeCompare(b.company);
      case "salary-high":
        // Basic salary sorting (would need more sophisticated parsing in production)
        return (b.salary || "").localeCompare(a.salary || "");
      case "salary-low":
        return (a.salary || "").localeCompare(b.salary || "");
      default:
        return 0;
    }
  }) : [];

  return (
    <div>
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Job Search</h1>
          
          {/* Advanced Search Filters */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Keywords</label>
                <Input
                  type="text"
                  placeholder="e.g. Software Engineer"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {UK_LOCATIONS.map((loc) => (
                      <SelectItem key={loc} value={loc}>
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {JOB_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Any Salary" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any Salary</SelectItem>
                    <SelectItem value="20-30">£20,000 - £30,000</SelectItem>
                    <SelectItem value="30-40">£30,000 - £40,000</SelectItem>
                    <SelectItem value="40-60">£40,000 - £60,000</SelectItem>
                    <SelectItem value="60-80">£60,000 - £80,000</SelectItem>
                    <SelectItem value="80+">£80,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button onClick={handleSearch} className="bg-uk-blue hover:bg-uk-blue/90">
                <Search className="h-4 w-4 mr-2" />
                Search Jobs
              </Button>
              <Button variant="outline" onClick={handleClearFilters}>
                <Filter className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            </div>
          </div>
          
          {/* Results Summary */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <p className="text-gray-600">
              Showing <span className="font-medium">{sortedJobs.length}</span> jobs
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="date">Date Posted</SelectItem>
                  <SelectItem value="salary-high">Salary (High to Low)</SelectItem>
                  <SelectItem value="salary-low">Salary (Low to High)</SelectItem>
                  <SelectItem value="company">Company Name</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
      
      {/* Job Listings */}
      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-lg h-48"></div>
              </div>
            ))}
          </div>
        ) : sortedJobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
            <Button onClick={handleClearFilters} className="mt-4">
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
