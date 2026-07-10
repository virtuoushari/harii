/**
 * TaskFlow – Team Project Management Dashboard
 * Client-Side JavaScript Logic (ES6+)
 */

document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. DATA STATE MANAGEMENT
    // ==========================================
    const state = {
        currentUser: {
            name: "Sarah Jenkins",
            role: "Product Manager",
            email: "sarah.j@taskflow.io",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80",
            lang: "en",
            theme: "dark",
            accent: "indigo"
        },
        team: [
            { id: "member-1", name: "Sarah Jenkins", role: "Product Manager", email: "sarah.j@taskflow.io", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80", online: true, productivity: 94, tasksCount: 3 },
            { id: "member-2", name: "Dave Miller", role: "Lead Engineer", email: "dave.m@taskflow.io", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80", online: true, productivity: 89, tasksCount: 5 },
            { id: "member-3", name: "Alex Chen", role: "UX Designer", email: "alex.c@taskflow.io", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80", online: false, productivity: 92, tasksCount: 2 },
            { id: "member-4", name: "Emma Watson", role: "QA Engineer", email: "emma.w@taskflow.io", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80", online: true, productivity: 85, tasksCount: 4 },
            { id: "member-5", name: "Robert Downey", role: "DevOps Engineer", email: "robert.d@taskflow.io", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format&fit=crop&q=80", online: false, productivity: 88, tasksCount: 1 }
        ],
        projects: [
            { id: "project-1", name: "TaskFlow SaaS Redesign", desc: "Design and implement the high-fidelity glassmorphism user interface templates and routing systems.", progress: 68, deadline: "2026-07-28", priority: "High", status: "Active", members: ["member-1", "member-3", "member-2"] },
            { id: "project-2", name: "Mobile Application Sync", desc: "Build offline storage synchronization engine and service worker cache patterns for iOS and Android.", progress: 42, deadline: "2026-08-15", priority: "High", status: "Active", members: ["member-2", "member-4"] },
            { id: "project-3", name: "Analytics Dashboard Engine", desc: "Integrate multi-series line, area, and pie charts summarizing quarterly business outputs.", progress: 15, deadline: "2026-09-10", priority: "Medium", status: "Active", members: ["member-1", "member-3"] },
            { id: "project-4", name: "Infrastructure Security Audit", desc: "Run external pen-tests and patch Docker image vulnerabilities to attain SOC2 compliance standards.", progress: 100, deadline: "2026-06-30", priority: "Low", status: "Completed", members: ["member-5", "member-2"] },
            { id: "project-5", name: "Multi-Language Settings Node", desc: "Translate interface keys to Spanish, French, and German utilizing dynamic local storage dictionaries.", progress: 0, deadline: "2026-10-01", priority: "Medium", status: "On Hold", members: ["member-1", "member-4"] }
        ],
        tasks: [
            { id: "task-1", title: "Refactor Dashboard CSS layout grids", status: "progress", priority: "High", assignee: "member-2", date: "2026-07-14", labels: ["CSS", "Frontend"], progress: 80, comments: 4, attachments: 2 },
            { id: "task-2", title: "Draft glassmorphism color palette variables", status: "completed", priority: "Medium", assignee: "member-3", date: "2026-07-08", labels: ["Design", "Tokens"], progress: 100, comments: 2, attachments: 6 },
            { id: "task-3", title: "Write API endpoints unit tests assertions", status: "review", priority: "High", assignee: "member-4", date: "2026-07-12", labels: ["Backend", "QA"], progress: 95, comments: 7, attachments: 1 },
            { id: "task-4", title: "Resolve docker compose environment configurations", status: "todo", priority: "Low", assignee: "member-5", date: "2026-07-25", labels: ["DevOps"], progress: 0, comments: 0, attachments: 0 },
            { id: "task-5", title: "Incorporate ChartJS canvas resize handlers", status: "progress", priority: "High", assignee: "member-2", date: "2026-07-16", labels: ["JS", "Charts"], progress: 50, comments: 3, attachments: 3 },
            { id: "task-6", title: "Map out monthly calendar grid calculation", status: "todo", priority: "Medium", assignee: "member-1", date: "2026-07-20", labels: ["Frontend"], progress: 10, comments: 1, attachments: 0 },
            { id: "task-7", title: "Test notifications drawer viewport bounds", status: "todo", priority: "Low", assignee: "member-4", date: "2026-07-29", labels: ["QA"], progress: 0, comments: 2, attachments: 1 }
        ],
        activities: [
            { id: "act-1", user: "Dave Miller", text: "completed task <strong>Draft glassmorphism color palette variables</strong>", time: "10 mins ago", type: "success" },
            { id: "act-2", user: "Emma Watson", text: "commented on <strong>Write API endpoints unit tests assertions</strong>", time: "1 hour ago", type: "info" },
            { id: "act-3", user: "Sarah Jenkins", text: "created a new project <strong>Analytics Dashboard Engine</strong>", time: "3 hours ago", type: "primary" },
            { id: "act-4", user: "Robert Downey", text: "uploaded 2 files to <strong>Infrastructure Security Audit</strong>", time: "Yesterday", type: "warning" }
        ],
        notifications: [
            { id: "notif-1", text: "<strong>Dave Miller</strong> assigned you to 'Map out monthly calendar grid calculation'.", time: "5 mins ago", read: false, icon: "user-plus", color: "primary-bg-light text-primary" },
            { id: "notif-2", text: "Task 'Refactor Dashboard CSS layout grids' priority updated to <strong>High</strong>.", time: "1 hour ago", read: false, icon: "alert-triangle", color: "danger-bg-light text-danger" },
            { id: "notif-3", text: "Weekly productivity report for TaskFlow workspace is ready.", time: "2 hours ago", read: true, icon: "bar-chart-2", color: "success-bg-light text-success" }
        ],
        recentFiles: [
            { name: "TaskFlow_Figma_Mockups_v4.fig", size: "24.5 MB", uploader: "Alex Chen", date: "Today, 11:24 AM" },
            { name: "Server_Penetration_Log.xlsx", size: "4.8 MB", uploader: "Robert Downey", date: "Yesterday, 4:15 PM" },
            { name: "Router_Design_Architecture.pdf", size: "1.2 MB", uploader: "Sarah Jenkins", date: "July 08, 2026" }
        ],
        calendarEvents: [
            { title: "Project Sprint Plan", date: "2026-07-10", type: "meeting" },
            { title: "TaskFlow Redesign Deadline", date: "2026-07-28", type: "deadline" },
            { title: "Client Demo Meeting", date: "2026-07-15", type: "meeting" },
            { title: "SOC2 Compliance Milestone", date: "2026-06-30", type: "milestone" },
            { title: "Team Weekly Sync", date: "2026-07-06", type: "meeting" },
            { title: "Database Sync Release", date: "2026-07-24", type: "milestone" }
        ],
        teamMessages: [
            { sender: "Dave Miller", text: "Hey Sarah, completed the database sync scripts. Can you check them in the files panel?", time: "10:15 AM", self: false },
            { sender: "Sarah Jenkins", text: "Sure thing! Reviewing the repository right now.", time: "10:18 AM", self: true }
        ],
        currentMonth: new Date(2026, 6, 10) // July 2026
    };

    // Keep references to active Chart instances for resizing / destruction
    let charts = {};

    // ==========================================
    // 2. ROUTER & PANEL CONTROLLER
    // ==========================================
    function initRouter() {
        const triggers = document.querySelectorAll(".nav-link-trigger");
        triggers.forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const targetSectionId = link.getAttribute("data-target");
                if (targetSectionId) {
                    navigateTo(targetSectionId);
                    
                    // Specific subtab parameters for Settings
                    const subtab = link.getAttribute("data-tab");
                    if (subtab && targetSectionId === "settings-section") {
                        activateSettingsSubtab(subtab);
                    }
                }
                
                // Hide sidebar on mobile click
                const sidebar = document.getElementById("sidebar-drawer");
                if (sidebar) sidebar.classList.remove("open");
            });
        });

        // Listen for browser hashes
        window.addEventListener("hashchange", () => {
            const hash = window.location.hash.substring(1);
            if (hash) {
                const section = document.getElementById(`${hash}-section`);
                if (section) navigateTo(`${hash}-section`);
            }
        });
    }

    function navigateTo(sectionId) {
        // Toggle view active class
        const sections = document.querySelectorAll(".view-section");
        sections.forEach(sec => {
            sec.classList.remove("active");
        });
        const activeSection = document.getElementById(sectionId);
        if (activeSection) {
            activeSection.classList.add("active");
        }

        // Toggle link active class in sidebar
        const links = document.querySelectorAll(".sidebar-link");
        links.forEach(l => {
            l.classList.remove("active");
            if (l.getAttribute("data-target") === sectionId) {
                l.classList.add("active");
            }
        });

        // Set Breadcrumb
        const titleMap = {
            "dashboard-section": "Dashboard",
            "projects-section": "Projects",
            "tasks-section": "Tasks Board",
            "team-section": "Team Directory",
            "calendar-section": "Calendar Schedule",
            "reports-section": "Reports Summary",
            "settings-section": "Settings"
        };
        const titleLabel = document.getElementById("current-view-title");
        if (titleLabel) {
            titleLabel.textContent = titleMap[sectionId] || "Dashboard";
        }

        // Post-navigation render operations
        if (sectionId === "dashboard-section") {
            runCounters();
            renderDashboardActivities();
            renderRecentFiles();
            initCharts();
        } else if (sectionId === "projects-section") {
            renderProjects();
        } else if (sectionId === "tasks-section") {
            renderKanban();
        } else if (sectionId === "team-section") {
            renderTeam();
        } else if (sectionId === "calendar-section") {
            renderCalendar();
        }

        // Scroll view back to top
        const scroller = document.getElementById("main-content-scroll");
        if (scroller) scroller.scrollTop = 0;
    }

    function activateSettingsSubtab(tabName) {
        const tabs = document.querySelectorAll(".settings-tab-btn");
        const panes = document.querySelectorAll(".settings-pane-content");
        
        tabs.forEach(t => {
            t.classList.remove("active");
            if (t.getAttribute("data-settings-tab") === tabName) t.classList.add("active");
        });

        panes.forEach(p => {
            p.classList.remove("active");
        });
        const activePane = document.getElementById(`pane-${tabName}`);
        if (activePane) activePane.classList.add("active");
    }

    // ==========================================
    // 3. STATS INLINE COUNTERS
    // ==========================================
    function runCounters() {
        const counters = document.querySelectorAll(".counter");
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-value"), 10);
            const duration = 1000; // 1s animation duration
            const startTime = performance.now();

            function updateCount(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic logic
                const easeValue = progress === 1 ? target : Math.round(target * (1 - Math.pow(1 - progress, 3)));
                counter.textContent = easeValue;

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = target;
                }
            }
            requestAnimationFrame(updateCount);
        });
    }

    // ==========================================
    // 4. CHARTJS BUILDER
    // ==========================================
    function initCharts() {
        // Destroy existing configurations if they exist
        Object.keys(charts).forEach(key => {
            if (charts[key]) charts[key].destroy();
        });

        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const gridColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";
        const labelColor = isDark ? "#9CA3AF" : "#4B5563";
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || "#4F46E5";
        const secondaryColor = getComputedStyle(document.documentElement).getPropertyValue('--secondary').trim() || "#06B6D4";

        // Chart 1: Project Progress (Line Chart)
        const lineCtx = document.getElementById("projectProgressChart");
        if (lineCtx) {
            charts.progress = new Chart(lineCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                    datasets: [{
                        label: 'Velocity Output',
                        data: [20, 35, 42, 60, 55, 78, 92],
                        borderColor: primaryColor,
                        backgroundColor: 'rgba(79, 70, 229, 0.05)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { grid: { color: gridColor }, ticks: { color: labelColor } },
                        y: { grid: { color: gridColor }, ticks: { color: labelColor } }
                    }
                }
            });
        }

        // Chart 2: Task Status (Pie Chart)
        const pieCtx = document.getElementById("taskStatusChart");
        if (pieCtx) {
            // Count task statuses
            const counts = { todo: 0, progress: 0, review: 0, completed: 0 };
            state.tasks.forEach(t => counts[t.status] = (counts[t.status] || 0) + 1);

            charts.status = new Chart(pieCtx, {
                type: 'doughnut',
                data: {
                    labels: ['To Do', 'In Progress', 'Review', 'Completed'],
                    datasets: [{
                        data: [counts.todo, counts.progress, counts.review, counts.completed],
                        backgroundColor: [primaryColor, secondaryColor, '#F59E0B', '#10B981'],
                        borderWidth: isDark ? 2 : 1,
                        borderColor: isDark ? '#111827' : '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: labelColor, boxWidth: 12, font: { size: 10 } }
                        }
                    },
                    cutout: '65%'
                }
            });
        }

        // Chart 3: Weekly Productivity (Bar Chart)
        const barCtx = document.getElementById("weeklyProductivityChart");
        if (barCtx) {
            charts.productivity = new Chart(barCtx, {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                    datasets: [{
                        label: 'Tasks Resolved',
                        data: [12, 19, 15, 22, 17],
                        backgroundColor: secondaryColor,
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: labelColor } },
                        y: { grid: { color: gridColor }, ticks: { color: labelColor } }
                    }
                }
            });
        }

        // Chart 4: Team Performance (Area Chart)
        const areaCtx = document.getElementById("teamPerformanceChart");
        if (areaCtx) {
            charts.team = new Chart(areaCtx, {
                type: 'line',
                data: {
                    labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
                    datasets: [
                        {
                            label: 'Sarah',
                            data: [82, 85, 90, 94],
                            borderColor: primaryColor,
                            backgroundColor: 'rgba(79, 70, 229, 0.08)',
                            fill: true,
                            tension: 0.3
                        },
                        {
                            label: 'Dave',
                            data: [75, 88, 80, 89],
                            borderColor: secondaryColor,
                            backgroundColor: 'rgba(6, 182, 212, 0.08)',
                            fill: true,
                            tension: 0.3
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: { color: labelColor, font: { size: 10 } }
                        }
                    },
                    scales: {
                        x: { grid: { color: gridColor }, ticks: { color: labelColor } },
                        y: { grid: { color: gridColor }, ticks: { color: labelColor } }
                    }
                }
            });
        }
    }

    // ==========================================
    // 5. PROJECTS SECTION LOGIC
    // ==========================================
    function renderProjects() {
        const container = document.getElementById("projects-container");
        if (!container) return;

        const searchQuery = document.getElementById("project-search").value.toLowerCase();
        const statusFilter = document.getElementById("project-filter-status").value;
        const priorityFilter = document.getElementById("project-filter-priority").value;

        // Filter projects
        const filtered = state.projects.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.desc.toLowerCase().includes(searchQuery);
            const matchesStatus = statusFilter === "all" || p.status === statusFilter;
            const matchesPriority = priorityFilter === "all" || p.priority === priorityFilter;
            return matchesSearch && matchesStatus && matchesPriority;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="glass-card col-span-2 empty-state-container">
                    <i data-lucide="folder-x" class="empty-illustration text-muted"></i>
                    <h3 class="empty-title">No projects found</h3>
                    <p class="empty-desc">Adjust your filters or query, or create a brand new project.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        container.innerHTML = filtered.map(p => {
            const priorityClass = p.priority === "High" ? "danger-bg-light text-danger" : p.priority === "Medium" ? "warning-bg-light text-warning" : "success-bg-light text-success";
            const statusClass = p.status === "Completed" ? "success-bg-light text-success" : p.status === "On Hold" ? "warning-bg-light text-warning" : "primary-bg-light text-primary";
            
            // Map members avatars
            const avatarsHtml = p.members.map(memberId => {
                const member = state.team.find(t => t.id === memberId);
                return member ? `<img src="${member.avatar}" alt="${member.name}" class="avatar-stack-member" title="${member.name}">` : '';
            }).join('');

            return `
                <div class="glass-card project-card">
                    <div class="project-card-header">
                        <div>
                            <h3 class="project-name">${p.name}</h3>
                            <span class="badge ${statusClass}">${p.status}</span>
                        </div>
                        <span class="badge ${priorityClass}">${p.priority}</span>
                    </div>
                    <div class="project-card-body">
                        <p class="project-desc-text">${p.desc}</p>
                        <div class="project-meta-row mt-3">
                            <span class="project-progress-lbl">Progress</span>
                            <span class="project-progress-percentage">${p.progress}%</span>
                        </div>
                        <div class="progress-bar-container">
                            <div class="progress-fill" style="width: ${p.progress}%"></div>
                        </div>
                    </div>
                    <div class="project-card-footer">
                        <div class="project-members-avatars">
                            ${avatarsHtml}
                        </div>
                        <div class="flex-column text-right">
                            <span class="text-xs text-muted">Deadline:</span>
                            <span class="text-xs font-semibold">${p.deadline}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        lucide.createIcons();
    }

    // ==========================================
    // 6. KANBAN BOARD SYSTEM
    // ==========================================
    function renderKanban() {
        const statuses = ["todo", "progress", "review", "completed"];
        const searchQuery = document.getElementById("task-search").value.toLowerCase();
        const priorityFilter = document.getElementById("task-filter-priority").value;
        const assigneeFilter = document.getElementById("task-filter-assignee").value;

        statuses.forEach(status => {
            const container = document.getElementById(`container-${status}`);
            if (!container) return;

            const filteredTasks = state.tasks.filter(t => {
                const matchesStatus = t.status === status;
                const matchesSearch = t.title.toLowerCase().includes(searchQuery) || t.labels.some(lbl => lbl.toLowerCase().includes(searchQuery));
                const matchesPriority = priorityFilter === "all" || t.priority === priorityFilter;
                const matchesAssignee = assigneeFilter === "all" || t.assignee === assigneeFilter;
                return matchesStatus && matchesSearch && matchesPriority && matchesAssignee;
            });

            // Update column badge counter
            const badge = document.getElementById(`count-${status}`);
            if (badge) badge.textContent = filteredTasks.length;

            if (filteredTasks.length === 0) {
                container.innerHTML = `
                    <div class="empty-state-container py-3">
                        <p class="text-xs text-muted">No items</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = filteredTasks.map(t => {
                const member = state.team.find(m => m.id === t.assignee);
                const memberName = member ? member.name : "Unassigned";
                const memberAvatar = member ? member.avatar : "https://via.placeholder.com/24";
                
                const priorityBadgeClass = t.priority === "High" ? "danger-bg" : t.priority === "Medium" ? "warning-bg" : "success-bg";
                const tagsHtml = t.labels.map(lbl => `<span class="tag-badge">${lbl}</span>`).join('');

                return `
                    <div class="task-card" draggable="true" data-id="${t.id}" id="card-${t.id}">
                        <div class="task-card-tags">
                            <span class="badge text-xs ${priorityBadgeClass}">${t.priority}</span>
                            ${tagsHtml}
                        </div>
                        <h4 class="task-card-title">${t.title}</h4>
                        ${t.progress > 0 && t.status !== "completed" ? `
                            <div class="task-card-progress">
                                <div class="progress-bar-container mini">
                                    <div class="progress-fill" style="width: ${t.progress}%"></div>
                                </div>
                            </div>
                        ` : ''}
                        <div class="task-card-meta">
                            <span class="text-xs text-muted">${t.date}</span>
                            <div class="task-card-left-meta">
                                ${t.comments > 0 ? `
                                    <span class="meta-item-inline" title="Comments">
                                        <i data-lucide="message-square"></i> ${t.comments}
                                    </span>
                                ` : ''}
                                ${t.attachments > 0 ? `
                                    <span class="meta-item-inline" title="Attachments">
                                        <i data-lucide="paperclip"></i> ${t.attachments}
                                    </span>
                                ` : ''}
                                <img src="${memberAvatar}" alt="${memberName}" class="task-card-assignee" title="Assigned to ${memberName}">
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        });

        lucide.createIcons();
        initDragAndDrop();
    }

    function initDragAndDrop() {
        const cards = document.querySelectorAll(".task-card");
        const containers = document.querySelectorAll(".kanban-cards-container");

        cards.forEach(card => {
            card.addEventListener("dragstart", (e) => {
                card.classList.add("dragging");
                e.dataTransfer.setData("text/plain", card.getAttribute("data-id"));
            });

            card.addEventListener("dragend", () => {
                card.classList.remove("dragging");
            });
        });

        containers.forEach(container => {
            container.addEventListener("dragover", (e) => {
                e.preventDefault();
                container.classList.add("drag-over");
            });

            container.addEventListener("dragleave", () => {
                container.classList.remove("drag-over");
            });

            container.addEventListener("drop", (e) => {
                e.preventDefault();
                container.classList.remove("drag-over");
                
                const taskId = e.dataTransfer.getData("text/plain");
                const card = document.getElementById(`card-${taskId}`);
                if (!card) return;

                const column = container.closest(".kanban-column");
                const newStatus = column.getAttribute("data-status");

                // Find and update task status
                const task = state.tasks.find(t => t.id === taskId);
                if (task && task.status !== newStatus) {
                    const oldStatus = task.status;
                    task.status = newStatus;
                    
                    // Trigger toast
                    const statusLabels = { todo: "To Do", progress: "In Progress", review: "Review", completed: "Completed" };
                    showToast(`Moved "${task.title}" to ${statusLabels[newStatus]}`, "success");

                    // Re-render
                    renderKanban();
                    updateOverallStats();
                }
            });
        });
    }

    function updateOverallStats() {
        // Recount tasks
        const stats = { todo: 0, progress: 0, review: 0, completed: 0 };
        state.tasks.forEach(t => {
            if (t.status === "completed") stats.completed++;
            else if (t.status === "progress") stats.progress++;
            else if (t.status === "review") stats.review++;
            else stats.todo++;
        });

        const activeCount = stats.progress + stats.review + stats.todo;
        const totalCompleted = stats.completed;

        // Update dashboard widgets if counters exist
        const activeTasksWidget = document.querySelector('[data-value="28"]');
        if (activeTasksWidget) activeTasksWidget.setAttribute("data-value", activeCount);

        const compWidget = document.querySelector('[data-value="142"]');
        if (compWidget) compWidget.setAttribute("data-value", totalCompleted);
    }

    // ==========================================
    // 7. INTERACTIVE CALENDAR SCHEDULER
    // ==========================================
    function renderCalendar() {
        const label = document.getElementById("calendar-month-year-label");
        const daysContainer = document.getElementById("calendar-days-container");
        if (!daysContainer) return;

        const year = state.currentMonth.getFullYear();
        const month = state.currentMonth.getMonth();
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        
        label.textContent = `${monthNames[month]} ${year}`;

        // Get first day of month and total days
        const firstDayIndex = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();
        const prevMonthTotalDays = new Date(year, month, 0).getDate();

        daysContainer.innerHTML = '';

        // Render previous month overlap days
        for (let i = firstDayIndex - 1; i >= 0; i--) {
            const dayNum = prevMonthTotalDays - i;
            const formattedDate = `${year}-${String(month).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            daysContainer.appendChild(createCalendarCell(dayNum, true, formattedDate));
        }

        // Render current month days
        const today = new Date();
        for (let d = 1; d <= totalDays; d++) {
            const isToday = today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;
            const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            daysContainer.appendChild(createCalendarCell(d, false, formattedDate, isToday));
        }

        // Render next month overlap days
        const totalRendered = firstDayIndex + totalDays;
        const nextMonthOverlaps = totalRendered % 7 === 0 ? 0 : 7 - (totalRendered % 7);
        for (let n = 1; n <= nextMonthOverlaps; n++) {
            const formattedDate = `${year}-${String(month + 2).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
            daysContainer.appendChild(createCalendarCell(n, true, formattedDate));
        }

        renderCalendarEventsList();
    }

    function createCalendarCell(dayNum, isOtherMonth, dateStr, isToday = false) {
        const cell = document.createElement("div");
        cell.className = `calendar-day-cell ${isOtherMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`;
        
        cell.innerHTML = `
            <span class="day-number">${dayNum}</span>
            <div class="day-events-wrapper"></div>
        `;

        // Check for state events matching this date
        const events = state.calendarEvents.filter(e => e.date === dateStr);
        const wrapper = cell.querySelector(".day-events-wrapper");
        
        events.forEach(e => {
            const dot = document.createElement("span");
            let badgeClass = "success-bg";
            if (e.type === "meeting") badgeClass = "warning-bg";
            else if (e.type === "deadline") badgeClass = "danger-bg";
            else if (e.type === "milestone") badgeClass = "secondary-bg";

            dot.className = `cal-event-dot ${badgeClass}`;
            dot.textContent = e.title;
            dot.title = `${e.title} (${e.type})`;
            wrapper.appendChild(dot);
        });

        return cell;
    }

    function renderCalendarEventsList() {
        const eventsList = document.getElementById("calendar-events-list");
        if (!eventsList) return;

        // Render current month events
        const year = state.currentMonth.getFullYear();
        const month = String(state.currentMonth.getMonth() + 1).padStart(2, '0');
        const monthPrefix = `${year}-${month}`;

        const monthEvents = state.calendarEvents.filter(e => e.date.startsWith(monthPrefix));

        if (monthEvents.length === 0) {
            eventsList.innerHTML = `
                <div class="empty-state-container py-3">
                    <p class="text-xs text-muted">No scheduled events for this month.</p>
                </div>
            `;
            return;
        }

        // Sort by date ascending
        monthEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

        eventsList.innerHTML = monthEvents.map(e => {
            const dateObj = new Date(e.date);
            const dateFormatted = dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
            
            return `
                <div class="event-list-item-card type-${e.type}">
                    <div class="event-details">
                        <span class="event-item-title">${e.title}</span>
                        <span class="event-item-meta">${dateFormatted} • ${e.type.toUpperCase()}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    // ==========================================
    // 8. TEAM SECTION LOGIC
    // ==========================================
    function renderTeam() {
        const container = document.getElementById("team-container");
        if (!container) return;

        const searchQuery = document.getElementById("team-search").value.toLowerCase();
        const statusFilter = document.getElementById("team-filter-status").value;

        const filtered = state.team.filter(t => {
            const matchesSearch = t.name.toLowerCase().includes(searchQuery) || t.role.toLowerCase().includes(searchQuery) || t.email.toLowerCase().includes(searchQuery);
            const matchesStatus = statusFilter === "all" || (statusFilter === "online" && t.online) || (statusFilter === "offline" && !t.online);
            return matchesSearch && matchesStatus;
        });

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="glass-card col-span-2 empty-state-container">
                    <i data-lucide="user-minus" class="empty-illustration text-muted"></i>
                    <h3 class="empty-title">No members found</h3>
                    <p class="empty-desc">Adjust search criteria or filters.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        container.innerHTML = filtered.map(t => {
            return `
                <div class="glass-card team-member-card">
                    <div class="online-status-badge">
                        <span class="status-dot-pulse ${t.online ? 'online' : 'offline'}"></span>
                        <span class="text-xs text-muted">${t.online ? 'Online' : 'Offline'}</span>
                    </div>
                    <img src="${t.avatar}" alt="${t.name}" class="team-card-avatar">
                    <h3 class="team-card-name">${t.name}</h3>
                    <span class="team-card-role">${t.role}</span>
                    <div class="team-card-stats">
                        <div class="team-stat-item">
                            <span class="team-stat-val">${t.tasksCount}</span>
                            <span class="team-stat-lbl">Tasks</span>
                        </div>
                        <div class="team-stat-item">
                            <span class="team-stat-val">${t.productivity}%</span>
                            <span class="team-stat-lbl">Bandwidth</span>
                        </div>
                    </div>
                    <a href="mailto:${t.email}" class="btn btn-outline btn-xs btn-block">
                        <i data-lucide="mail"></i> Email
                    </a>
                </div>
            `;
        }).join('');

        lucide.createIcons();
    }

    // ==========================================
    // 9. ACTIVITY FEED & RECENT FILES
    // ==========================================
    function renderDashboardActivities() {
        const timeline = document.getElementById("activity-timeline-container");
        if (!timeline) return;

        timeline.innerHTML = state.activities.map(act => {
            let colorClass = "primary-bg";
            if (act.type === "success") colorClass = "success-bg";
            else if (act.type === "info") colorClass = "info-bg";
            else if (act.type === "warning") colorClass = "warning-bg";

            return `
                <div class="activity-item">
                    <span class="activity-dot-indicator ${colorClass}"></span>
                    <div class="activity-content">
                        <span class="activity-text"><strong>${act.user}</strong> ${act.text}</span>
                        <span class="activity-time">${act.time}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    function renderRecentFiles() {
        const container = document.getElementById("recent-files-container");
        if (!container) return;

        container.innerHTML = state.recentFiles.map(file => {
            let extension = file.name.split('.').pop().toLowerCase();
            let icon = "file-text";
            let iconColor = "primary-bg-light text-primary";
            
            if (extension === "xlsx" || extension === "csv") {
                icon = "sheet";
                iconColor = "success-bg-light text-success";
            } else if (extension === "pdf") {
                icon = "file-text";
                iconColor = "danger-bg-light text-danger";
            } else if (extension === "fig" || extension === "png" || extension === "jpg") {
                icon = "image";
                iconColor = "secondary-bg-light text-secondary";
            }

            return `
                <div class="file-row-card">
                    <div class="file-icon-text">
                        <div class="file-icon-box ${iconColor}">
                            <i data-lucide="${icon}"></i>
                        </div>
                        <div class="flex-column">
                            <span class="file-name">${file.name}</span>
                            <span class="file-meta-sub">${file.size} • ${file.uploader}</span>
                        </div>
                    </div>
                    <span class="text-xs text-muted">${file.date}</span>
                </div>
            `;
        }).join('');

        lucide.createIcons();
    }

    // ==========================================
    // 10. AI ASSISTANT PANEL DRAWERS
    // ==========================================
    const aiForm = document.getElementById("ai-chat-form");
    const aiInput = document.getElementById("ai-chat-input");
    const aiBody = document.getElementById("ai-chat-body");

    if (aiForm) {
        aiForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = aiInput.value.trim();
            if (!text) return;

            // Render user bubble
            appendAiChatMessage("user", text);
            aiInput.value = '';

            // Loading state replies
            setTimeout(() => {
                let reply = "I didn't quite catch that. Try asking me for 'stats', 'activities', or 'outstanding calendar events'.";
                const q = text.toLowerCase();
                if (q.includes("stats") || q.includes("dashboard")) {
                    reply = `Current Workspace metrics: 
                        - Total active tasks: ${state.tasks.filter(t => t.status !== "completed").length}
                        - Total projects: ${state.projects.length}
                        - Total team members: ${state.team.length}`;
                } else if (q.includes("activities") || q.includes("recent")) {
                    reply = `Recent timeline events: 
                        - ${state.activities[0].user} completed a task (10m ago).
                        - ${state.activities[1].user} added a comment (1h ago).`;
                } else if (q.includes("calendar") || q.includes("deadline")) {
                    reply = `You have ${state.calendarEvents.length} events scheduled in July, including:
                        - Project Sprint Plan (July 10)
                        - TaskFlow Redesign Deadline (July 28).`;
                } else if (q.includes("hello") || q.includes("hi")) {
                    reply = "Hello Sarah! How can I support your project configurations today?";
                }

                appendAiChatMessage("ai", reply);
            }, 800);
        });
    }

    function appendAiChatMessage(sender, text) {
        const wrapper = document.createElement("div");
        wrapper.className = `chat-message ${sender}`;
        
        if (sender === "ai") {
            wrapper.innerHTML = `
                <div class="chat-avatar-wrapper">
                    <i data-lucide="sparkles" class="text-secondary"></i>
                </div>
                <div class="chat-bubble">${text}</div>
            `;
        } else {
            wrapper.innerHTML = `<div class="chat-bubble">${text}</div>`;
        }

        aiBody.appendChild(wrapper);
        aiBody.scrollTop = aiBody.scrollHeight;
        lucide.createIcons();
    }

    // ==========================================
    // 11. GENERAL CHAT WIDGET
    // ==========================================
    const chatBubbleTrigger = document.getElementById("team-chat-trigger");
    const chatWidgetBox = document.getElementById("team-chat-box");
    const chatForm = document.getElementById("team-chat-form");
    const chatInput = document.getElementById("team-chat-input");
    const chatBody = document.getElementById("team-chat-body");

    if (chatBubbleTrigger) {
        chatBubbleTrigger.addEventListener("click", () => {
            const isHidden = chatWidgetBox.classList.toggle("hidden");
            chatBubbleTrigger.querySelector(".chat-icon").classList.toggle("hidden", !isHidden);
            chatBubbleTrigger.querySelector(".close-icon").classList.toggle("hidden", isHidden);
            
            // Clear message badge
            const badge = chatBubbleTrigger.querySelector(".chat-badge");
            if (badge) badge.classList.add("hidden");
        });
    }

    const closeChatBtn = document.getElementById("btn-close-chat-widget");
    if (closeChatBtn) {
        closeChatBtn.addEventListener("click", () => {
            chatWidgetBox.classList.add("hidden");
            chatBubbleTrigger.querySelector(".chat-icon").classList.remove("hidden");
            chatBubbleTrigger.querySelector(".close-icon").classList.add("hidden");
        });
    }

    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;

            // Render message row
            const msg = document.createElement("div");
            msg.className = "chat-msg self";
            msg.innerHTML = `
                <span class="chat-msg-sender">Sarah Jenkins</span>
                <p class="chat-msg-bubble">${text}</p>
            `;
            chatBody.appendChild(msg);
            chatInput.value = '';
            chatBody.scrollTop = chatBody.scrollHeight;

            // Simulate quick response
            setTimeout(() => {
                const reply = document.createElement("div");
                reply.className = "chat-msg";
                reply.innerHTML = `
                    <span class="chat-msg-sender">Dave Miller</span>
                    <p class="chat-msg-bubble">Understood, working on it!</p>
                `;
                chatBody.appendChild(reply);
                chatBody.scrollTop = chatBody.scrollHeight;
            }, 1500);
        });
    }

    // ==========================================
    // 12. TOAST SYSTEM NOTIFIER
    // ==========================================
    function showToast(message, type = "info") {
        const container = document.getElementById("toast-wrapper");
        if (!container) return;

        const toast = document.createElement("div");
        toast.className = `toast-alert`;

        let icon = "info";
        let colorClass = "text-info";
        if (type === "success") {
            icon = "check-circle";
            colorClass = "text-success";
        } else if (type === "warning") {
            icon = "alert-circle";
            colorClass = "text-warning";
        } else if (type === "danger") {
            icon = "x-circle";
            colorClass = "text-danger";
        }

        toast.innerHTML = `
            <div class="toast-icon-frame ${colorClass}">
                <i data-lucide="${icon}"></i>
            </div>
            <span class="toast-msg-text">${message}</span>
        `;

        container.appendChild(toast);
        lucide.createIcons();

        // Animate out and remove after 3.5 seconds
        setTimeout(() => {
            toast.classList.add("leaving");
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3200);
    }

    // ==========================================
    // 13. SIDE DRAWER NOTIFICATIONS CENTER
    // ==========================================
    function renderNotifications() {
        const container = document.getElementById("notifications-list-container");
        if (!container) return;

        // Render count
        const unreadCount = state.notifications.filter(n => !n.read).length;
        const badge = document.getElementById("notifications-count");
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? "flex" : "none";
        }

        container.innerHTML = state.notifications.map(n => {
            return `
                <div class="notification-item-card ${n.read ? '' : 'unread'}" data-id="${n.id}">
                    <div class="notif-bubble-icon ${n.color}">
                        <i data-lucide="${n.icon || 'bell'}"></i>
                    </div>
                    <div class="flex-column">
                        <span class="notif-desc">${n.text}</span>
                        <span class="notif-time">${n.time}</span>
                    </div>
                </div>
            `;
        }).join('');

        lucide.createIcons();

        // Click to read notification
        container.querySelectorAll(".notification-item-card").forEach(card => {
            card.addEventListener("click", () => {
                const notifId = card.getAttribute("data-id");
                const item = state.notifications.find(n => n.id === notifId);
                if (item && !item.read) {
                    item.read = true;
                    renderNotifications();
                }
            });
        });
    }

    const markAllReadBtn = document.getElementById("btn-mark-all-read");
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener("click", () => {
            state.notifications.forEach(n => n.read = true);
            renderNotifications();
            showToast("All notifications marked as read.", "success");
        });
    }

    // ==========================================
    // 14. QUICK ADD TASK MODAL ENGINE
    // ==========================================
    const quickAddForm = document.getElementById("quick-add-task-form");
    const quickAddModal = document.getElementById("modal-quick-add");

    // Populate team options inside modal assignee select
    function populateAssigneeSelects() {
        const taskAssigneeSelect = document.getElementById("task-assignee-input");
        const filterAssigneeSelect = document.getElementById("task-filter-assignee");

        if (taskAssigneeSelect && filterAssigneeSelect) {
            const optionsHtml = state.team.map(m => `<option value="${m.id}">${m.name}</option>`).join('');
            taskAssigneeSelect.innerHTML = `<option value="">Unassigned</option>${optionsHtml}`;
            
            filterAssigneeSelect.innerHTML = `<option value="all">All Assignees</option>${optionsHtml}`;
        }
    }

    // Universal Open Modal
    window.openQuickAddModal = function(defaultStatus = "todo") {
        if (quickAddModal) {
            quickAddModal.classList.add("open");
            // Set initial status selection
            const statusSelect = document.getElementById("task-status-input");
            if (statusSelect) statusSelect.value = defaultStatus;
        }
    };

    // Close Modal
    function closeQuickAddModal() {
        if (quickAddModal) {
            quickAddModal.classList.remove("open");
            quickAddForm.reset();
        }
    }

    const modalCloseBtn = document.getElementById("btn-close-task-modal");
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeQuickAddModal);

    const modalCancelBtn = document.getElementById("btn-cancel-task-modal");
    if (modalCancelBtn) modalCancelBtn.addEventListener("click", closeQuickAddModal);

    if (quickAddForm) {
        quickAddForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const title = document.getElementById("task-title-input").value.trim();
            const status = document.getElementById("task-status-input").value;
            const priority = document.getElementById("task-priority-input").value;
            const assignee = document.getElementById("task-assignee-input").value || "member-1"; // fallback to current user
            const dueDate = document.getElementById("task-date-input").value || "2026-07-20";
            const labelsInput = document.getElementById("task-labels-input").value.trim();
            
            const labels = labelsInput ? labelsInput.split(',').map(s => s.trim()) : ["Dev"];

            const newTask = {
                id: `task-${Date.now()}`,
                title: title,
                status: status,
                priority: priority,
                assignee: assignee,
                date: dueDate,
                labels: labels,
                progress: 0,
                comments: 0,
                attachments: 0
            };

            state.tasks.push(newTask);
            showToast(`Task "${title}" created successfully!`, "success");
            
            // Update activities feed
            state.activities.unshift({
                id: `act-${Date.now()}`,
                user: "Sarah Jenkins",
                text: `created task <strong>${title}</strong>`,
                time: "Just now",
                type: "primary"
            });

            closeQuickAddModal();
            renderKanban();
            updateOverallStats();
            
            // Re-render dashboard features if they are active
            const dashboardSection = document.getElementById("dashboard-section");
            if (dashboardSection && dashboardSection.classList.contains("active")) {
                runCounters();
                renderDashboardActivities();
            }
        });
    }

    // ==========================================
    // 15. INTERACTIVE FILTERS HOOKS
    // ==========================================
    
    // Project filters
    const projSearch = document.getElementById("project-search");
    if (projSearch) projSearch.addEventListener("input", renderProjects);
    
    const projStatusSelect = document.getElementById("project-filter-status");
    if (projStatusSelect) projStatusSelect.addEventListener("change", renderProjects);
    
    const projPrioritySelect = document.getElementById("project-filter-priority");
    if (projPrioritySelect) projPrioritySelect.addEventListener("change", renderProjects);

    // Kanban board filters
    const taskSearch = document.getElementById("task-search");
    if (taskSearch) taskSearch.addEventListener("input", renderKanban);
    
    const taskPrioritySelect = document.getElementById("task-filter-priority");
    if (taskPrioritySelect) taskPrioritySelect.addEventListener("change", renderKanban);
    
    const taskAssigneeSelect = document.getElementById("task-filter-assignee");
    if (taskAssigneeSelect) taskAssigneeSelect.addEventListener("change", renderKanban);

    // Team filters
    const teamSearchInput = document.getElementById("team-search");
    if (teamSearchInput) teamSearchInput.addEventListener("input", renderTeam);
    
    const teamStatusSelect = document.getElementById("team-filter-status");
    if (teamStatusSelect) teamStatusSelect.addEventListener("change", renderTeam);

    // ==========================================
    // 16. DRAG & DROP FILE UPLOADS
    // ==========================================
    const uploadZone = document.getElementById("dashboard-upload-zone");
    const fileInput = document.getElementById("dashboard-file-input");

    if (uploadZone) {
        uploadZone.addEventListener("click", () => {
            if (fileInput) fileInput.click();
        });

        if (fileInput) {
            fileInput.addEventListener("change", (e) => {
                if (e.target.files.length > 0) {
                    processUploadedFiles(e.target.files);
                }
            });
        }
    }

    function processUploadedFiles(filesList) {
        for (let i = 0; i < filesList.length; i++) {
            const file = filesList[i];
            const fileSizeStr = file.size > 1024 * 1024 
                ? (file.size / (1024 * 1024)).toFixed(1) + " MB" 
                : (file.size / 1024).toFixed(1) + " KB";

            const fileObj = {
                name: file.name,
                size: fileSizeStr,
                uploader: state.currentUser.name,
                date: "Today, Just now"
            };

            state.recentFiles.unshift(fileObj);
            showToast(`Uploaded ${file.name}`, "success");
        }
        renderRecentFiles();
    }

    // ==========================================
    // 17. SYSTEM THEME & ACCENT SYSTEM
    // ==========================================
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "light" ? "dark" : "light";
            setSystemTheme(newTheme);
        });
    }

    function setSystemTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        state.currentUser.theme = theme;
        
        // Sync active state in Settings Subtab if visible
        const themeCards = document.querySelectorAll(".theme-card");
        themeCards.forEach(card => {
            card.classList.toggle("active", card.getAttribute("data-theme-val") === theme);
        });

        // Redraw charts with matching grid line themes
        const dashboardActive = document.getElementById("dashboard-section").classList.contains("active");
        if (dashboardActive) {
            initCharts();
        }

        showToast(`Switched interface style to ${theme} mode`, "success");
    }

    // Theme selector options in settings
    document.querySelectorAll(".theme-card").forEach(card => {
        card.addEventListener("click", () => {
            const theme = card.getAttribute("data-theme-val");
            if (theme) setSystemTheme(theme);
        });
    });

    // Accent colors selectors in settings
    document.querySelectorAll(".color-badge").forEach(badge => {
        badge.addEventListener("click", () => {
            document.querySelectorAll(".color-badge").forEach(b => b.classList.remove("active"));
            badge.classList.add("active");
            
            const color = badge.getAttribute("data-color");
            state.currentUser.accent = color;
            showToast(`Accent color updated to ${color}`, "success");
        });
    });

    // ==========================================
    // 18. DRAWERS TOGGLES
    // ==========================================
    function setupDrawers() {
        // Sidebar collapse on desktop / mobile toggles
        const sidebarToggle = document.getElementById("sidebar-toggle");
        const sidebar = document.getElementById("sidebar-drawer");
        
        if (sidebarToggle && sidebar) {
            sidebarToggle.addEventListener("click", (e) => {
                e.stopPropagation();
                sidebar.classList.toggle("open");
            });

            // Overlay click dismiss
            const overlay = document.getElementById("sidebar-overlay");
            if (overlay) {
                overlay.addEventListener("click", () => {
                    sidebar.classList.remove("open");
                });
            }
        }

        // Drawer 1: Notifications Drawers
        const notifToggle = document.getElementById("notifications-toggle");
        const notifDrawer = document.getElementById("drawer-notifications");
        const notifClose = document.getElementById("btn-close-notifications");

        if (notifToggle && notifDrawer) {
            notifToggle.addEventListener("click", (e) => {
                e.stopPropagation();
                notifDrawer.classList.toggle("open");
                // Close AI panel if it was open
                const aiDrawer = document.getElementById("drawer-ai");
                if (aiDrawer) aiDrawer.classList.remove("open");
            });
        }

        if (notifClose && notifDrawer) {
            notifClose.addEventListener("click", () => {
                notifDrawer.classList.remove("open");
            });
        }

        // Drawer 2: AI Assistant
        const aiToggle = document.getElementById("ai-toggle");
        const aiDrawer = document.getElementById("drawer-ai");
        const aiClose = document.getElementById("btn-close-ai");

        if (aiToggle && aiDrawer) {
            aiToggle.addEventListener("click", (e) => {
                e.stopPropagation();
                aiDrawer.classList.toggle("open");
                // Close notifications if it was open
                if (notifDrawer) notifDrawer.classList.remove("open");
            });
        }

        if (aiClose && aiDrawer) {
            aiClose.addEventListener("click", () => {
                aiDrawer.classList.remove("open");
            });
        }

        // Close dropdown / drawer on document body clicks
        document.addEventListener("click", (e) => {
            // Profile dropdown click logic
            const profileBtn = document.getElementById("profile-dropdown-btn");
            const profileMenu = document.getElementById("profile-dropdown");
            if (profileBtn && profileMenu) {
                if (profileBtn.contains(e.target)) {
                    profileMenu.classList.toggle("open");
                } else {
                    profileMenu.classList.remove("open");
                }
            }

            // Close side drawers if user clicks outside of them
            if (notifDrawer && notifDrawer.classList.contains("open") && !notifDrawer.contains(e.target) && !notifToggle.contains(e.target)) {
                notifDrawer.classList.remove("open");
            }
            if (aiDrawer && aiDrawer.classList.contains("open") && !aiDrawer.contains(e.target) && !aiToggle.contains(e.target)) {
                aiDrawer.classList.remove("open");
            }
        });
    }

    // ==========================================
    // 19. SETTINGS FORMS & SUB-TABS BINDINGS
    // ==========================================
    function setupSettingsInteractivity() {
        const settingsTabButtons = document.querySelectorAll(".settings-tab-btn");
        settingsTabButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const subtabVal = btn.getAttribute("data-settings-tab");
                if (subtabVal) activateSettingsSubtab(subtabVal);
            });
        });

        // Profile Uploader Trigger
        const avatarTrigger = document.getElementById("btn-upload-avatar-trigger");
        const avatarInput = document.getElementById("profile-avatar-input");
        const avatarPreview = document.getElementById("settings-avatar-preview");
        const navAvatar = document.getElementById("nav-avatar");

        if (avatarTrigger && avatarInput) {
            avatarTrigger.addEventListener("click", () => avatarInput.click());
            avatarInput.addEventListener("change", (e) => {
                if (e.target.files && e.target.files[0]) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        avatarPreview.src = event.target.result;
                        if (navAvatar) navAvatar.src = event.target.result;
                        showToast("Profile image updated successfully!", "success");
                    };
                    reader.readAsDataURL(e.target.files[0]);
                }
            });
        }

        // Profile Submit
        const profileForm = document.getElementById("profile-settings-form");
        if (profileForm) {
            profileForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const newName = document.getElementById("profile-name").value.trim();
                const newTitle = document.getElementById("profile-title").value.trim();
                
                state.currentUser.name = newName;
                state.currentUser.role = newTitle;
                
                const desktopNameNode = document.querySelector(".user-name-desktop");
                if (desktopNameNode) desktopNameNode.textContent = newName;

                // Sync inside dropdown
                const ddName = document.querySelector(".dropdown-user-name");
                const ddRole = document.querySelector(".dropdown-user-role");
                if (ddName) ddName.textContent = newName;
                if (ddRole) ddRole.textContent = newTitle;

                showToast("Profile details updated successfully", "success");
            });
        }

        // Security Submit
        const securityForm = document.getElementById("security-settings-form");
        if (securityForm) {
            securityForm.addEventListener("submit", (e) => {
                e.preventDefault();
                showToast("Password updated and account credentials synced.", "success");
                securityForm.reset();
            });
        }
    }

    // ==========================================
    // 20. BIND EVENTS FOR NEW ADDS (QUICK ADD/FAB)
    // ==========================================
    function setupFloatingActions() {
        const fabBtn = document.getElementById("global-fab-add");
        if (fabBtn) {
            fabBtn.addEventListener("click", () => {
                openQuickAddModal("todo");
            });
        }

        const dashboardAddBtn = document.getElementById("dashboard-quick-add");
        if (dashboardAddBtn) {
            dashboardAddBtn.addEventListener("click", () => {
                openQuickAddModal("todo");
            });
        }

        const mainAddBtn = document.getElementById("btn-quick-add-task");
        if (mainAddBtn) {
            mainAddBtn.addEventListener("click", () => {
                openQuickAddModal("todo");
            });
        }

        // Plus button on swimlane column headers
        document.querySelectorAll(".add-task-inline-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const status = btn.getAttribute("data-status");
                openQuickAddModal(status || "todo");
            });
        });

        // Other modal click mock events (UI only)
        const reportsDLButtons = document.querySelectorAll(".btn-download-report");
        reportsDLButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const type = btn.getAttribute("data-type").toUpperCase();
                showToast(`Generating and downloading quarterly ${type} report...`, "success");
            });
        });

        // Setup legal links click
        const legalLinks = document.querySelectorAll(".footer-modal-trigger");
        const legalModal = document.getElementById("modal-legal");
        const legalTitle = document.getElementById("legal-modal-title");
        const legalBody = document.getElementById("legal-modal-body");
        const legalClose = document.getElementById("btn-close-legal-modal");
        const legalOk = document.getElementById("btn-close-legal-ok");

        const legalContents = {
            privacy: {
                title: "Privacy Policy",
                body: `<p>At TaskFlow, accessible from taskflow.io, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by TaskFlow and how we use it.</p>
                <h4 class="mt-3 font-semibold">Log Files</h4>
                <p class="text-sm text-secondary">TaskFlow follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.</p>
                <h4 class="mt-3 font-semibold">Consent</h4>
                <p class="text-sm text-secondary">By using our website, you hereby consent to our Privacy Policy and agree to its terms.</p>`
            },
            terms: {
                title: "Terms of Service",
                body: `<p>Welcome to TaskFlow! These terms and conditions outline the rules and regulations for the use of TaskFlow's Workspace Dashboard Services.</p>
                <h4 class="mt-3 font-semibold">License</h4>
                <p class="text-sm text-secondary">Unless otherwise stated, TaskFlow and/or its licensors own the intellectual property rights for all material on TaskFlow. All intellectual property rights are reserved. You may access this from TaskFlow for your own personal use subjected to restrictions set in these terms and conditions.</p>
                <h4 class="mt-3 font-semibold">User Content</h4>
                <p class="text-sm text-secondary">Parts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. TaskFlow does not filter, edit, publish or review Comments prior to their presence on the website.</p>`
            },
            help: {
                title: "Help Center & Documentation",
                body: `<p>Need assistance with configuring your TaskFlow boards or integration credentials?</p>
                <h4 class="mt-3 font-semibold">Keyboard Shortcuts</h4>
                <ul class="text-sm text-secondary mt-2 flex-column gap-1">
                    <li><code>/</code> - Focus global search bar</li>
                    <li><code>n</code> - Open Quick Add task modal</li>
                    <li><code>esc</code> - Close active drawers or modals</li>
                </ul>
                <h4 class="mt-3 font-semibold">Contact Support</h4>
                <p class="text-sm text-secondary">Drop us a line at support@taskflow.io for standard 24/7 technical troubleshooting.</p>`
            }
        };

        legalLinks.forEach(lnk => {
            lnk.addEventListener("click", (e) => {
                e.preventDefault();
                const page = lnk.getAttribute("data-modal");
                if (legalModal && legalContents[page]) {
                    legalTitle.textContent = legalContents[page].title;
                    legalBody.innerHTML = legalContents[page].body;
                    legalModal.classList.add("open");
                }
            });
        });

        function closeLegal() {
            if (legalModal) legalModal.classList.remove("open");
        }

        if (legalClose) legalClose.addEventListener("click", closeLegal);
        if (legalOk) legalOk.addEventListener("click", closeLegal);

        // Calendar Next/Prev Actions
        const calPrev = document.getElementById("cal-prev-month");
        const calNext = document.getElementById("cal-next-month");

        if (calPrev) {
            calPrev.addEventListener("click", () => {
                state.currentMonth.setMonth(state.currentMonth.getMonth() - 1);
                renderCalendar();
            });
        }
        if (calNext) {
            calNext.addEventListener("click", () => {
                state.currentMonth.setMonth(state.currentMonth.getMonth() + 1);
                renderCalendar();
            });
        }

        // Setup custom event and project creation placeholder prompts
        const btnNewProj = document.getElementById("btn-new-project");
        if (btnNewProj) {
            btnNewProj.addEventListener("click", () => {
                showToast("Opening 'Create New Project' workflow (mock setup).", "info");
            });
        }

        const btnAddEvent = document.getElementById("btn-add-event");
        if (btnAddEvent) {
            btnAddEvent.addEventListener("click", () => {
                showToast("Opening 'New Schedule Event' template (mock setup).", "info");
            });
        }

        const btnInviteMem = document.getElementById("btn-invite-member");
        if (btnInviteMem) {
            btnInviteMem.addEventListener("click", () => {
                showToast("Invite link copied to clipboard!", "success");
            });
        }
    }

    // ==========================================
    // 21. KEYBOARD SHORTCUTS
    // ==========================================
    function setupKeyboardShortcuts() {
        document.addEventListener("keydown", (e) => {
            // Global search trigger '/'
            if (e.key === "/" && document.activeElement !== document.getElementById("global-search")) {
                const search = document.getElementById("global-search");
                if (search) {
                    e.preventDefault();
                    search.focus();
                }
            }

            // Quick task creation 'n'
            if (e.key === "n" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA" && document.activeElement.tagName !== "SELECT") {
                e.preventDefault();
                openQuickAddModal("todo");
            }

            // Escape key closures
            if (e.key === "Escape") {
                // Close modals
                closeQuickAddModal();
                const legalModal = document.getElementById("modal-legal");
                if (legalModal) legalModal.classList.remove("open");

                // Close drawers
                const notifDrawer = document.getElementById("drawer-notifications");
                const aiDrawer = document.getElementById("drawer-ai");
                if (notifDrawer) notifDrawer.classList.remove("open");
                if (aiDrawer) aiDrawer.classList.remove("open");

                // Close widgets
                const chatWidgetBox = document.getElementById("team-chat-box");
                if (chatWidgetBox) {
                    chatWidgetBox.classList.add("hidden");
                    const trigger = document.getElementById("team-chat-trigger");
                    if (trigger) {
                        trigger.querySelector(".chat-icon").classList.remove("hidden");
                        trigger.querySelector(".close-icon").classList.add("hidden");
                    }
                }
            }
        });
    }

    // ==========================================
    // 22. GLOBAL SEARCH KEYBOARD DISPATCHER
    // ==========================================
    const globalSearchInput = document.getElementById("global-search");
    if (globalSearchInput) {
        globalSearchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (!query) return;

            // Route to proper tab and filter
            const activeSecId = document.querySelector(".view-section.active").id;
            
            if (activeSecId === "projects-section") {
                const searchP = document.getElementById("project-search");
                if (searchP) {
                    searchP.value = query;
                    renderProjects();
                }
            } else if (activeSecId === "tasks-section") {
                const searchT = document.getElementById("task-search");
                if (searchT) {
                    searchT.value = query;
                    renderKanban();
                }
            } else if (activeSecId === "team-section") {
                const searchTeam = document.getElementById("team-search");
                if (searchTeam) {
                    searchTeam.value = query;
                    renderTeam();
                }
            } else {
                // Auto switch to tasks board if user searches from dashboard
                navigateTo("tasks-section");
                const searchT = document.getElementById("task-search");
                if (searchT) {
                    searchT.value = query;
                    renderKanban();
                }
            }
        });
    }

    // ==========================================
    // 23. RUN INITIALIZATIONS
    // ==========================================
    function initialize() {
        initRouter();
        setupDrawers();
        populateAssigneeSelects();
        setupSettingsInteractivity();
        setupFloatingActions();
        setupKeyboardShortcuts();

        // Default navigation to Dashboard
        navigateTo("dashboard-section");
        renderNotifications();
    }

    initialize();
});
