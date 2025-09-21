import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Area, AreaChart } from "recharts";
import { TrendingUp, TrendingDown, Users, Calendar, Heart, DollarSign, Clock, Target } from "lucide-react";

const attendanceData = [
  { month: "Jan", attendance: 120, online: 45 },
  { month: "Feb", attendance: 135, online: 52 },
  { month: "Mar", attendance: 128, online: 48 },
  { month: "Apr", attendance: 145, online: 58 },
  { month: "May", attendance: 152, online: 62 },
  { month: "Jun", attendance: 148, online: 55 },
];

const engagementData = [
  { name: "Sermons", value: 35, color: "#8884d8" },
  { name: "Bible Study", value: 25, color: "#82ca9d" },
  { name: "Worship", value: 20, color: "#ffc658" },
  { name: "Prayer", value: 15, color: "#ff7300" },
  { name: "Events", value: 5, color: "#00ff88" },
];

const donationTrends = [
  { week: "W1", amount: 2500, goal: 3000 },
  { week: "W2", amount: 2800, goal: 3000 },
  { week: "W3", amount: 3200, goal: 3000 },
  { week: "W4", amount: 2900, goal: 3000 },
];

export function AdvancedAnalytics() {
  const totalAttendance = attendanceData[attendanceData.length - 1]?.attendance || 0;
  const previousAttendance = attendanceData[attendanceData.length - 2]?.attendance || 0;
  const attendanceGrowth = ((totalAttendance - previousAttendance) / previousAttendance * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Attendance</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAttendance}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {parseFloat(attendanceGrowth) > 0 ? (
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
              )}
              {Math.abs(parseFloat(attendanceGrowth))}% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Engagement</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">62</div>
            <div className="text-xs text-muted-foreground">
              Active online participants
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prayer Requests</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <div className="text-xs text-muted-foreground">
              This week
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Giving</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$11,400</div>
            <div className="text-xs text-muted-foreground">
              95% of monthly goal
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Trends</CardTitle>
            <CardDescription>
              Monthly in-person and online attendance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="attendance" stackId="1" stroke="#8884d8" fill="#8884d8" />
                <Area type="monotone" dataKey="online" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Engagement Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Engagement Distribution</CardTitle>
            <CardDescription>
              How members engage with different activities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={engagementData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {engagementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Giving Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Weekly Giving
            </CardTitle>
            <CardDescription>Progress towards monthly goal</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={donationTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#8884d8" />
                <Bar dataKey="goal" fill="#82ca9d" opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Ministry Health */}
        <Card>
          <CardHeader>
            <CardTitle>Ministry Health</CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Volunteer Participation</span>
                <span className="text-sm text-muted-foreground">78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Member Retention</span>
                <span className="text-sm text-muted-foreground">92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">New Member Integration</span>
                <span className="text-sm text-muted-foreground">65%</span>
              </div>
              <Progress value={65} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Digital Engagement</span>
                <span className="text-sm text-muted-foreground">84%</span>
              </div>
              <Progress value={84} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Quick Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Quick Insights
            </CardTitle>
            <CardDescription>AI-generated recommendations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-xs">Attendance</Badge>
              </div>
              <p className="text-sm">Consider offering more hybrid services - online engagement is growing steadily.</p>
            </div>
            
            <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-xs">Giving</Badge>
              </div>
              <p className="text-sm">Giving trends are positive. Consider launching a building fund campaign.</p>
            </div>
            
            <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-xs">Volunteers</Badge>
              </div>
              <p className="text-sm">Recruit more volunteers for Sunday morning services.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}