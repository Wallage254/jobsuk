import { useQuery } from "@tanstack/react-query";
import { Review } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ReviewCard } from "@/components/review-card";
import { Star } from "lucide-react";
import { useState } from "react";

interface ReviewStats {
  averageRating: number;
  breakdown: { [key: number]: number };
  totalReviews: number;
}

export default function Reviews() {
  const [sortBy, setSortBy] = useState("recent");

  const { data: reviews, isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews", { approved: true }],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<ReviewStats>({
    queryKey: ["/api/reviews/stats"],
  });

  const sortedReviews = reviews ? [...reviews].sort((a, b) => {
    switch (sortBy) {
      case "highest":
        return b.rating - a.rating;
      case "lowest":
        return a.rating - b.rating;
      case "helpful":
        return b.helpful - a.helpful;
      default:
        return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
    }
  }) : [];

  return (
    <div>
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Reviews & Testimonials</h1>
          <p className="text-gray-600 text-lg">See what job seekers and employers are saying about CrownOpportunities</p>
        </div>
      </div>
      
      {/* Overall Rating Section */}
      <div className="bg-gradient-to-r from-uk-blue to-blue-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            {statsLoading ? (
              <div className="animate-pulse">
                <div className="h-16 bg-white/20 rounded mb-4 w-32 mx-auto"></div>
                <div className="h-8 bg-white/20 rounded mb-4 w-48 mx-auto"></div>
              </div>
            ) : (
              <>
                <div className="text-6xl font-bold mb-4">{stats?.averageRating || 0}</div>
                <div className="flex justify-center items-center mb-4">
                  <div className="flex space-x-1 text-2xl">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-8 w-8 ${
                          star <= Math.round(stats?.averageRating || 0)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xl mb-2">Overall Rating</p>
                <p className="text-blue-100">Based on {stats?.totalReviews || 0} reviews from job seekers and employers</p>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Rating Breakdown */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Rating Breakdown</h2>
            {statsLoading ? (
              <div className="space-y-4 animate-pulse">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center">
                    <div className="w-8 h-4 bg-gray-200 rounded mr-4"></div>
                    <div className="flex-1 h-3 bg-gray-200 rounded"></div>
                    <div className="w-12 h-4 bg-gray-200 rounded ml-4"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {[5, 4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center">
                    <span className="w-8 text-gray-700">{rating}</span>
                    <Star className="h-5 w-5 text-yellow-400 ml-2 mr-4" />
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-yellow-400 h-3 rounded-full"
                        style={{ width: `${stats?.breakdown[rating] || 0}%` }}
                      ></div>
                    </div>
                    <span className="ml-4 text-gray-600 w-12">{stats?.breakdown[rating] || 0}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Reviews */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Recent Reviews</h2>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="highest">Highest Rated</SelectItem>
                  <SelectItem value="lowest">Lowest Rated</SelectItem>
                  <SelectItem value="helpful">Most Helpful</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {reviewsLoading ? (
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 rounded-lg h-48"></div>
                  </div>
                ))}
              </div>
            ) : sortedReviews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No reviews available.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {sortedReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
            
            {/* Load More Button */}
            {sortedReviews.length > 0 && (
              <div className="text-center mt-8">
                <Button className="bg-uk-blue hover:bg-uk-blue/90">
                  Load More Reviews
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
