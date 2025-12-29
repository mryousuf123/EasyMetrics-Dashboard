import DashboardLayout from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  course: z.string().min(1, "Please select a course"),
  cohort: z.string().min(1, "Please select a cohort"),
});

export default function Enroll() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      course: "",
      cohort: "spring-2025",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Enrollment Successful",
      description: `${values.fullName} has been enrolled in ${values.course}.`,
      className: "bg-primary text-primary-foreground border-none",
    });
    form.reset();
  }

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">Enroll Students</h1>
        <p className="text-muted-foreground mt-2">Add new students to the platform and assign courses.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="shadow-sm border-t-4 border-t-secondary">
          <CardHeader>
            <CardTitle>Registration Form</CardTitle>
            <CardDescription>Enter the student's details below.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 (555) 000-0000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="course"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Course</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a course" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="analytics">Business Analytics</SelectItem>
                          <SelectItem value="marketing">Digital Marketing</SelectItem>
                          <SelectItem value="accounting">Accounting 101</SelectItem>
                          <SelectItem value="ecommerce">E-Commerce Strategy</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="cohort"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cohort</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a cohort" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="spring-2025">Spring 2025</SelectItem>
                          <SelectItem value="summer-2025">Summer 2025</SelectItem>
                          <SelectItem value="fall-2025">Fall 2025</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4">
                  <Button type="submit" className="w-full h-11 text-base font-semibold shadow-md">
                    Enroll Student
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-6">
           <Card className="bg-primary text-primary-foreground border-none shadow-lg">
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <CheckCircle2 className="w-5 h-5 text-secondary" />
                 Quick Enrollment Tips
               </CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                 <h4 className="font-semibold mb-1 text-secondary">Verify Prerequisites</h4>
                 <p className="text-sm text-gray-300">Ensure the student meets all course prerequisites before enrolling them in advanced modules.</p>
               </div>
               <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                 <h4 className="font-semibold mb-1 text-secondary">Check Capacity</h4>
                 <p className="text-sm text-gray-300">Spring 2025 Business Analytics cohort is at 85% capacity. Only 12 seats remaining.</p>
               </div>
               <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                 <h4 className="font-semibold mb-1 text-secondary">Payment Confirmation</h4>
                 <p className="text-sm text-gray-300">Enrollment is provisional until the first installment payment is confirmed.</p>
               </div>
             </CardContent>
           </Card>

           <Card>
             <CardHeader>
               <CardTitle>Recent Enrollments</CardTitle>
             </CardHeader>
             <CardContent>
               <ul className="space-y-4">
                 {[1, 2, 3].map((i) => (
                   <li key={i} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                     <div>
                       <p className="font-medium text-sm">Student Name {i}</p>
                       <p className="text-xs text-muted-foreground">Digital Marketing</p>
                     </div>
                     <span className="text-xs bg-secondary/20 text-yellow-700 px-2 py-1 rounded-full font-medium">
                       Pending
                     </span>
                   </li>
                 ))}
               </ul>
             </CardContent>
           </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
