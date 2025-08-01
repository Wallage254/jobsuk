import { Review } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ThumbsUp, Flag } from "lucide-react";

interface ReviewCardProps {
  review: Review;
  showActions?: boolean;
}

export function ReviewCard({ review, showActions = true }: ReviewCardProps) {
  const timeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);

    if (months > 0) {
      return `${months} month${months > 1 ? 's' : ''} ago`;
    } else if (weeks > 0) {
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else {
      return 'Today';
    }
  };

  const getInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      "bg-uk-blue",
      "bg-green-600",
      "bg-purple-600",
      "bg-orange-600",
      "bg-pink-600",
      "bg-indigo-600",
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  return (
    <Card className="shadow-sm border border-gray-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <div className={`w-12 h-12 ${getAvatarColor(review.name)} text-white rounded-full flex items-center justify-center font-semibold text-lg`}>
              {getInitial(review.name)}
            </div>
            <div className="ml-4">
              <h4 className="font-semibold text-gray-900">{review.name}</h4>
              <p className="text-gray-600">{review.location}</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex space-x-1 mr-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">{timeAgo(review.createdDate)}</span>
          </div>
        </div>

        <p className="text-gray-700 leading-relaxed mb-4">{review.comment}</p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="text-sm text-gray-500">
            {review.userType === "job_seeker" ? "Job Seeker" : "Employer"} - 
            {review.userType === "job_seeker" ? " Technology Sector" : " Recruitment Agency"}
          </div>
          {showActions && (
            <div className="flex space-x-4 text-sm">
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-uk-blue">
                <ThumbsUp className="h-4 w-4 mr-1" />
                Helpful ({review.helpful})
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                <Flag className="h-4 w-4 mr-1" />
                Report
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
