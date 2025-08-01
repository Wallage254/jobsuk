import { Job } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, PoundSterling, Tag, Heart } from "lucide-react";
import { Link } from "wouter";

interface JobCardProps {
  job: Job;
  featured?: boolean;
}

export function JobCard({ job, featured = false }: JobCardProps) {
  const timeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return 'Just posted';
    }
  };

  return (
    <Card className="hover:shadow-lg transition duration-200">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-1">{job.title}</h3>
            <p className="text-uk-blue font-medium">{job.company}</p>
          </div>
          {(featured || job.featured) && (
            <Badge className="bg-green-100 text-green-800">Featured</Badge>
          )}
        </div>

        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="h-4 w-4 mr-2" />
          <span>{job.location}</span>
        </div>

        {job.salary && (
          <div className="flex items-center text-gray-600 mb-4">
            <PoundSterling className="h-4 w-4 mr-2" />
            <span>{job.salary}</span>
          </div>
        )}

        <p className="text-gray-700 mb-4 line-clamp-3">{job.description}</p>

        {job.skills && job.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {job.skills.slice(0, 3).map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            <Clock className="h-4 w-4 inline mr-1" />
            {timeAgo(job.postedDate)}
          </span>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4 mr-1" />
              Save
            </Button>
            <Link href={`/jobs/${job.id}`}>
              <Button size="sm" className="bg-uk-blue hover:bg-uk-blue/90">
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
