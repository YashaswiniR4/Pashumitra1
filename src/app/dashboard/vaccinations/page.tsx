
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Calendar as CalendarIcon, PlusCircle, BellRing, CheckCircle, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

const mockVaccinations = [
    { id: "vac_1", animalId: "cow_001", animalName: "Bessie", vaccineName: "FMD Vaccine", dueDate: "2024-08-15", status: "Upcoming" },
    { id: "vac_2", animalId: "goat_003", animalName: "Billy", vaccineName: "Blackleg Vaccine", dueDate: "2024-08-20", status: "Upcoming" },
    { id: "vac_3", animalId: "cow_002", animalName: "Daisy", vaccineName: "Rabies Vaccine", dueDate: "2024-07-30", status: "Due Soon" },
    { id: "vac_4", animalId: "sheep_001", animalName: "Shaun", vaccineName: "Tetanus Antitoxin", dueDate: "2024-07-25", status: "Overdue" },
    { id: "vac_5", animalId: "cow_001", animalName: "Bessie", vaccineName: "Brucellosis", dueDate: "2024-06-10", status: "Completed" },
];

const getStatusBadgeVariant = (status: string) => {
    switch (status) {
        case "Overdue":
        return "destructive";
        case "Due Soon":
        return "secondary";
        case "Completed":
        return "default";
        default:
        return "outline";
    }
};

export default function VaccinationsPage() {
  return (
    <>
      <PageHeader
        title="Vaccination Reminders"
        description="Schedule and track vaccinations for your livestock."
      />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Add New Reminder</CardTitle>
              <CardDescription>
                Fill out the details to schedule a new vaccination.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="animal">Animal</Label>
                <Select>
                  <SelectTrigger id="animal">
                    <SelectValue placeholder="Select an animal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cow_001">Bessie (Cow)</SelectItem>
                    <SelectItem value="cow_002">Daisy (Cow)</SelectItem>
                    <SelectItem value="goat_003">Billy (Goat)</SelectItem>
                    <SelectItem value="sheep_001">Shaun (Sheep)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="vaccineName">Vaccine Name</Label>
                <Input id="vaccineName" placeholder="e.g., FMD Vaccine" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !Date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      <span>Pick a date</span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
               <Button className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Reminder
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Schedule</CardTitle>
                    <CardDescription>A list of all pending and completed vaccinations.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Animal</TableHead>
                                <TableHead>Vaccine</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockVaccinations.map((vax) => (
                                <TableRow key={vax.id}>
                                    <TableCell className="font-medium">{vax.animalName}</TableCell>
                                    <TableCell>{vax.vaccineName}</TableCell>
                                    <TableCell>{format(new Date(vax.dueDate), "MMM d, yyyy")}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusBadgeVariant(vax.status)}>{vax.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" title="Mark as Complete" disabled={vax.status === 'Completed'}>
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                        </Button>
                                         <Button variant="ghost" size="icon" title="Send Reminder Now" disabled={vax.status === 'Completed'}>
                                            <BellRing className="h-4 w-4 text-blue-600" />
                                        </Button>
                                        <Button variant="ghost" size="icon" title="Delete">
                                            <Trash2 className="h-4 w-4 text-red-600" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
    