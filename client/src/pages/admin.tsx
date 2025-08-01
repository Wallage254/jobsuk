import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Job, Review, Message } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Briefcase, Star, Mail, Users, LogOut, Edit, Trash2, Check, X, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authForm, setAuthForm] = useState({ username: "", password: "" });
  const { toast } = useToast();

  // Authentication mutation
  const authMutation = useMutation({
    mutationFn: async (credentials: { username: string; password: string }) => {
      const response = await apiRequest("POST", "/api/auth/admin", credentials);
      return response.json();
    },
    onSuccess: (data) => {
      localStorage.setItem("adminToken", data.token);
      setIsAuthenticated(true);
      toast({
        title: "Welcome back!",
        description: "You are now logged in to the admin dashboard.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Invalid credentials",
        variant: "destructive",
      });
    },
  });

  // Data queries
  const { data: jobs, isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/jobs"],
    enabled: isAuthenticated,
  });

  const { data: reviews, isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews", { approved: false }],
    enabled: isAuthenticated,
  });

  const { data: messages, isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages"],
    enabled: isAuthenticated,
  });

  // Mutations for actions
  const updateReviewMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Review> }) => {
      return await apiRequest("PUT", `/api/reviews/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({ title: "Review updated successfully" });
    },
  });

  const updateMessageMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Message> }) => {
      return await apiRequest("PUT", `/api/messages/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      toast({ title: "Message updated successfully" });
    },
  });

  const deleteJobMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/jobs/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      toast({ title: "Job deleted successfully" });
    },
  });

  // Check if already authenticated
  useState(() => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      setIsAuthenticated(true);
    }
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    authMutation.mutate(authForm);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setIsAuthenticated(false);
    toast({ title: "Logged out successfully" });
  };

  const approveReview = (id: string) => {
    updateReviewMutation.mutate({ id, data: { approved: true } });
  };

  const rejectReview = (id: string) => {
    updateReviewMutation.mutate({ id, data: { approved: false } });
  };

  const markMessageAsRead = (id: string) => {
    updateMessageMutation.mutate({ id, data: { read: true } });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <Input
                  type="text"
                  value={authForm.username}
                  onChange={(e) => setAuthForm({ ...authForm, username: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <Input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-uk-blue hover:bg-uk-blue/90"
                disabled={authMutation.isPending}
              >
                {authMutation.isPending ? "Logging in..." : "Login"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = {
    activeJobs: jobs?.filter(job => job.active).length || 0,
    pendingReviews: reviews?.filter(review => !review.approved).length || 0,
    newMessages: messages?.filter(message => !message.read).length || 0,
    totalUsers: 1456, // Static for demo
  };

  return (
    <div>
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Manage jobs, reviews, and messages</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome back, Admin</span>
              <Button onClick={handleLogout} variant="outline" className="text-uk-red">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Dashboard Stats */}
      <div className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-uk-blue text-white rounded-lg flex items-center justify-center">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{stats.activeJobs}</div>
                    <div className="text-gray-600">Active Jobs</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{stats.pendingReviews}</div>
                    <div className="text-gray-600">Pending Reviews</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-yellow-600 text-white rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{stats.newMessages}</div>
                    <div className="text-gray-600">New Messages</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-600 text-white rounded-lg flex items-center justify-center">
                    <Users className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{stats.totalUsers}</div>
                    <div className="text-gray-600">Total Users</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Admin Tabs */}
          <Card>
            <Tabs defaultValue="jobs" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="jobs">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Manage Jobs
                </TabsTrigger>
                <TabsTrigger value="reviews">
                  <Star className="h-4 w-4 mr-2" />
                  Review Moderation
                </TabsTrigger>
                <TabsTrigger value="messages">
                  <Mail className="h-4 w-4 mr-2" />
                  Messages
                </TabsTrigger>
              </TabsList>
              
              {/* Jobs Management Tab */}
              <TabsContent value="jobs" className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Job Management</h3>
                  <Button className="bg-uk-blue hover:bg-uk-blue/90">
                    Add New Job
                  </Button>
                </div>
                
                {jobsLoading ? (
                  <div>Loading jobs...</div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Job Title</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Posted</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {jobs?.map((job) => (
                        <TableRow key={job.id}>
                          <TableCell className="font-medium">{job.title}</TableCell>
                          <TableCell>{job.company}</TableCell>
                          <TableCell>{job.location}</TableCell>
                          <TableCell>
                            <Badge variant={job.active ? "default" : "secondary"}>
                              {job.active ? "Active" : "Inactive"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {new Date(job.postedDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => deleteJobMutation.mutate(job.id)}
                              >
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </TabsContent>
              
              {/* Reviews Management Tab */}
              <TabsContent value="reviews" className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Review Moderation</h3>
                </div>
                
                {reviewsLoading ? (
                  <div>Loading reviews...</div>
                ) : reviews?.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No pending reviews to moderate.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reviews?.map((review) => (
                      <Card key={review.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-uk-blue text-white rounded-full flex items-center justify-center font-semibold">
                                {review.name.charAt(0)}
                              </div>
                              <div className="ml-3">
                                <h4 className="font-semibold text-gray-900">{review.name}</h4>
                                <p className="text-sm text-gray-600">{review.location}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`h-4 w-4 ${
                                      star <= review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <Badge variant="secondary">Pending</Badge>
                            </div>
                          </div>
                          <p className="text-gray-700 mb-4">{review.comment}</p>
                          <div className="flex justify-end space-x-2">
                            <Button 
                              size="sm" 
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => approveReview(review.id)}
                            >
                              <Check className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              onClick={() => rejectReview(review.id)}
                            >
                              <X className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
              
              {/* Messages Tab */}
              <TabsContent value="messages" className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Messages</h3>
                </div>
                
                {messagesLoading ? (
                  <div>Loading messages...</div>
                ) : messages?.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No messages to display.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages?.map((message) => (
                      <Card key={message.id} className={message.read ? "bg-gray-50" : "bg-blue-50"}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-semibold text-gray-900 capitalize">
                                {message.subject.replace(/_/g, ' ')}
                              </h4>
                              <p className="text-sm text-gray-600">
                                From: {message.firstName} {message.lastName} ({message.email})
                              </p>
                              <p className="text-sm text-gray-500">
                                Received: {new Date(message.createdDate).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge variant={message.read ? "secondary" : "default"}>
                              {message.read ? "Read" : "New"}
                            </Badge>
                          </div>
                          <p className="text-gray-700 mb-4">{message.message}</p>
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-uk-blue hover:bg-uk-blue/90">
                              Reply
                            </Button>
                            {!message.read && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => markMessageAsRead(message.id)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Mark as Read
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}
