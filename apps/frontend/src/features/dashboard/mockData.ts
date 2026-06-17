import type { ActivityItem, AiInsight, DashboardStats, Project } from "@/types";

export const mockStats: DashboardStats = {
    totalProjects: 12,
    totalTasks: 84,
    completedTasks: 61,
    dueTodayTasks: 5,
    overdueTasksCount: 2,
    completionRate: 73,
};

export const mockInsights: AiInsight[] = [
    {
        id: '1',
        type: 'warning',
        title: 'Deadline risk',
        description: '3 tasks in "Landing Page Redesign" are at risk of missing their deadline based on current velocity.',
    },
    {
        id: '2',
        type: 'suggestion',
        title: 'Workload imbalance',
        description: 'Jane has 40% more active tasks than the team average. Consider redistributing.',
    },
    {
        id: '3',
        type: 'achievement',
        title: 'Great progress',
        description: 'Your team completed 18 tasks this week — 22% above your usual pace.',
    },
];

export const mockActivity: ActivityItem[] = [
    {
        id: '1',
        user: { id: 'u1', name: 'Jane Doe' },
        action: 'completed',
        target: 'Landing page redesign',
        createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    },
    {
        id: '2',
        user: { id: 'u2', name: 'Mike Kim' },
        action: 'assigned a task to you in',
        target: 'Mobile App V2',
        createdAt: new Date(Date.now() - 4 * 3600000).toISOString(),
    },
    {
        id: '3',
        user: { id: 'u3', name: 'Sara Lee' },
        action: 'commented on',
        target: 'API Integration',
        createdAt: new Date(Date.now() - 6 * 3600000).toISOString(),
    },
    {
        id: '4',
        user: { id: 'u1', name: 'Jane Doe' },
        action: 'created a new project',
        target: 'Q3 Marketing Site',
        createdAt: new Date(Date.now() - 26 * 3600000).toISOString(),
    },
];

export const mockProjects: Project[] = [
    {
        id: 'p1',
        name: 'Landing Page Redesign',
        status: 'active',
        progress: 68,
        createdAt: new Date().toISOString(),
        organizationId: 'org1',
        memberCount: 4,
        taskCount: 22,
        completedTaskCount: 15,
    },
    {
        id: 'p2',
        name: 'Mobile App V2',
        status: 'active',
        progress: 34,
        createdAt: new Date().toISOString(),
        organizationId: 'org1',
        memberCount: 6,
        taskCount: 48,
        completedTaskCount: 16,
    },
    {
        id: 'p3',
        name: 'API Integration',
        status: 'on_hold',
        progress: 50,
        createdAt: new Date().toISOString(),
        organizationId: 'org1',
        memberCount: 3,
        taskCount: 14,
        completedTaskCount: 7,
    },
];