CollegeShit — Master Project Specification

1. Project Overview

Build CollegeShit, a private, invite-only social platform and digital archive for a close-knit group of college friends.

The platform should combine:

* A private social network.
* A daily posting system.
* A permanent archive of memories.
* A digital scrapbook and yearbook.
* Private messaging and group conversations.
* Community roles, achievements, and inside jokes.
* Administrative tools for managing the platform.

The goal is to create a distinctive, chaotic, funny, nostalgic corner of the internet where friends can document their college experience and revisit it years later.

The application should feel personal, entertaining, and deliberately designed—not like a generic social media template.

The platform is private by default. Only invited and approved users should be able to access the application.

⸻

2. Core Identity and Design Philosophy

The application should have a recognizable personality.

Its visual identity should combine:

* Physical scrapbook aesthetics.
* College nostalgia.
* Digital-camera photography.
* Messy collage layouts.
* Handwritten notes.
* Inside jokes and absurd humor.
* A slightly chaotic but polished interface.

The design should feel like a combination of a personal scrapbook, an old digital camera roll, a college yearbook, and a private social network.

Avoid generic dashboard aesthetics wherever possible.

The experience should be fun and visually interesting while remaining easy to navigate.

⸻

3. Authentication and User Accounts

The platform must support private, invitation-only registration.

Registration

* Users must register using a valid invitation code.
* Invitation codes should support single-use restrictions.
* Invitation codes should support expiration dates.
* Administrators should be able to revoke invitation codes.
* Registration should require a real full name.
* Users may have a username assigned or selected during registration.
* Usernames and real names should be locked after registration by default.
* Administrators must be able to override locked identity fields.
* Registration should prevent duplicate accounts and usernames.

Authentication

Implement:

* Secure login and logout.
* Password hashing using Argon2id.
* Secure session management.
* Password recovery.
* Optional two-factor authentication.
* Session expiration.
* Rate limiting on authentication endpoints.
* Protection against brute-force attacks.

User Settings

Users should be able to manage:

* Profile pictures.
* Profile banners.
* Bios.
* Display preferences.
* Notification preferences.
* Theme preferences.
* Privacy settings.
* Passwords and authentication settings.

⸻

4. User Profiles

Every user should have a dedicated profile page.

Profiles should include:

* Profile picture.
* Banner image.
* Full name.
* Username.
* Bio.
* Join date.
* Current role.
* Custom badges.
* Total posts.
* Total comments.
* Activity statistics.
* Achievements.
* Recent activity.

Profiles should feel like personal scrapbook pages rather than generic account pages.

Allow administrators to award custom badges and achievements.

⸻

5. Daily Posting System

The daily posting system is one of the central features of CollegeShit.

Users should be able to publish posts throughout the day.

Daily Posting Rules

* Posts are associated with a specific calendar day.
* The server must enforce the daily posting cutoff.
* The cutoff should occur at midnight in a configurable timezone.
* Once the cutoff passes, posts from that day become read-only.
* Users cannot edit or delete locked posts unless explicitly authorized.
* Administrators should have override permissions.
* Comments and reactions should remain available after posts are locked.
* Historical posts should remain accessible through the archive.
* Posts should not automatically disappear or be overwritten.

The default system should allow unlimited posts per user per day, with an administrator-configurable posting limit if desired.

Post Content

Posts should support:

* Text.
* Images.
* Videos.
* GIFs.
* File attachments.
* Multiple attachments.
* Captions.
* Reactions.
* Comments.
* Mentions.

Daily Feed

Create a daily feed showing:

* Posts from the current day.
* Author information.
* Post timestamps.
* Media previews.
* Comments.
* Reactions.
* A countdown to the daily cutoff.

The feed should make it easy to see what everyone has posted that day.

⸻

6. Comments and Reactions

Users should be able to interact with posts.

Implement:

* Comments.
* Threaded replies.
* Reactions.
* Mentions.
* Comment timestamps.
* Comment editing where permitted.
* Comment deletion where permitted.
* Moderation controls.

Reactions should be customizable and should support the personality of the platform.

Consider reactions beyond standard likes, including humorous and community-specific reactions.

⸻

7. Archive System

The archive is one of the most important parts of CollegeShit.

Every day should become a permanent record of the group’s activity.

Users should be able to browse:

* Individual days.
* Weeks.
* Months.
* Years.
* Individual user archives.
* All historical posts.

Archive Navigation

Create an intuitive calendar-based archive.

Users should be able to navigate backward and forward through time and quickly find specific dates.

Archive Search

Support searching by:

* User.
* Date.
* Date range.
* Keyword.
* Post content.
* Comments.
* Media.
* Reactions.

Use SQLite FTS5 for full-text search where appropriate.

Special Archive Features

Implement special archive experiences:

On This Day: Show posts and memories from the same date in previous years.

Yearbook: A yearly collection of the group’s best moments, posts, and statistics.

Hall of Fame: Highlight memorable posts, users, achievements, and moments.

Hall of Shame: A humorous collection of particularly embarrassing or notorious moments, subject to moderation and community rules.

Lost Archives: A place for forgotten, unusual, or otherwise overlooked memories.

Random Archive: Allow users to discover a random historical post or day.

⸻

8. Private Messaging

Implement a private messaging system.

Features should include:

* One-to-one direct messages.
* Group conversations.
* Message timestamps.
* Read receipts.
* Typing indicators.
* Image and file attachments.
* Conversation search.
* Message history.
* Muting conversations.
* Blocking users where appropriate.

Messaging permissions and moderation policies should be clearly defined.

⸻

9. The Regime — Community Hierarchy

Create a humorous internal hierarchy called The Regime.

The hierarchy should be a central part of the platform’s identity.

Hierarchy

The permanent symbolic figure at the top should be:

Kim Jong Un

Below this figure is the:

Supreme Leader

The Supreme Leader is appointed and removed exclusively by the platform owner.

Optional additional positions include:

* Deputy Supreme Leader.
* Minister.
* Government Official.
* Citizen.

The hierarchy should have:

* Role badges.
* Profile indicators.
* Leadership history.
* Appointment records.
* Custom role descriptions.
* Administrative controls.

The Supreme Leader may have cosmetic privileges, announcement permissions, or access to special group spaces.

Important: The Regime is a community role system. It must not replace actual application security or administrator permissions.

Only the platform owner should control the appointment or removal of the Supreme Leader.

⸻

10. Administration Dashboard

Build a dedicated administration dashboard.

Administrators should be able to manage the platform without directly editing the database.

Dashboard Overview

Display:

* Total registered users.
* Active users.
* Total posts.
* Total comments.
* Total reactions.
* Invitation statistics.
* Recent activity.
* Storage usage.
* System health information.

User Management

Administrators should be able to:

* View users.
* Create invitations.
* Revoke invitations.
* Disable accounts.
* Restore accounts.
* Modify user information.
* Override locked usernames and real names.
* Assign badges.
* Manage roles.
* Review user activity.

Content Management

Administrators should be able to:

* Review posts.
* Review comments.
* Remove inappropriate content.
* Restore content where possible.
* Manage reports.
* Review attachments.

Configuration

Administrators should be able to configure:

* Daily posting cutoff.
* Application timezone.
* Posting limits.
* Upload limits.
* Invitation settings.
* Theme defaults.
* Feature availability.
* Notification settings.

Audit Logs

Important administrative actions must be recorded.

Audit logs should be protected from ordinary user modification.

⸻

11. Scrapbook Interface and Visual Design

The interface should be visually distinctive.

Primary Aesthetic

Use a combination of:

* Off-white paper backgrounds.
* Torn paper edges.
* Polaroid-style image frames.
* Handwritten typography.
* Tape and sticker decorations.
* Collage layouts.
* Film grain.
* Subtle shadows.
* Paper textures.
* Scrapbook-inspired navigation.

The interface should feel like a physical scrapbook brought online.

Themes

Support multiple themes:

1. Classic Scrapbook.
2. Y2K.
3. Digital Camera.
4. Darkroom.
5. Minimal Archive.
6. Custom Theme.

Themes should be modular and configurable.

Animations

Use tasteful animations and transitions.

Avoid excessive animation that makes the application slow or difficult to use.

Respect reduced-motion accessibility preferences.

⸻

12. Notifications

Implement an internal notification system.

Notifications should support:

* New comments.
* Replies.
* Mentions.
* Reactions.
* Direct messages.
* Group messages.
* Administrative announcements.
* Invitations.
* Role changes.
* Achievement awards.

Users should be able to manage notification preferences.

⸻

13. Search

Create a global search experience.

Users should be able to search:

* Posts.
* Comments.
* Users.
* Archives.
* Conversations where permitted.
* Dates.
* Media descriptions.

Search must respect access permissions.

Use SQLite FTS5 where appropriate.

⸻

14. Media Uploads and Storage

The platform should support media uploads.

Use a storage abstraction so the application is not permanently tied to one provider.

Potential integration:

* Filestack.
* Local filesystem storage.
* Cloud object storage.

Support:

* Images.
* Videos.
* GIFs.
* Documents.
* Other permitted attachments.

Implement:

* File type validation.
* File size limits.
* Secure upload handling.
* Access control.
* Safe file serving.
* Storage usage tracking.

Do not trust file extensions alone when validating uploads.

⸻

15. Database Architecture

Use SQLite as the primary database.

Do not build a custom database engine.

The database should be embedded, reliable, portable, and maintainable.

Use proper migrations, indexes, constraints, and transactions.

Suggested Tables

* users
* profiles
* invitations
* posts
* comments
* reactions
* attachments
* messages
* conversations
* conversation_members
* roles
* permissions
* achievements
* user_achievements
* hierarchy
* audit_logs
* notifications
* reports
* settings
* backups
* sessions

The final schema may be adjusted as the application develops.

Maintain referential integrity and avoid unnecessary duplication.

Use SQLite FTS5 for full-text search.

Implement database migrations so schema changes can be applied safely.

⸻

16. Backup and Restore

Implement a proper backup system.

Support:

* Full application backups.
* Database backups.
* Media backups.
* Configuration backups.
* Manual backups.
* Scheduled backups.
* Backup retention policies.
* Backup integrity verification.
* Restore procedures.

Backups should be encrypted where appropriate.

Use SQLite’s supported online backup mechanisms rather than copying an actively written database file unsafely.

Restoration must be validated before replacing production data.

Never silently overwrite existing data during restoration.

⸻

17. Security Requirements

Security is a core requirement.

Implement:

* HTTPS.
* Argon2id password hashing.
* Secure HTTP-only cookies.
* SameSite cookie protections.
* CSRF protection.
* XSS prevention.
* SQL injection prevention.
* Content Security Policy.
* Authentication rate limiting.
* Server-side authorization.
* Role-based access control.
* Secure session management.
* Upload validation.
* Secure file access.
* Encrypted backups.
* Audit logging.

All permissions must be enforced on the server.

Never rely exclusively on hiding frontend buttons or pages.

Clearly distinguish between:

* Encryption in transit.
* Encryption at rest.
* End-to-end encryption.

Do not claim end-to-end encryption unless it has actually been implemented.

⸻

18. Technology Stack

Use a maintainable and modular architecture.

Frontend

* HTML.
* CSS.
* JavaScript.

Backend

* Node.js.
* Express or Fastify.

Database

* SQLite.

API

* REST API.

Version Control

* GitHub.

The frontend and backend should be cleanly separated.

Use reusable components and maintainable modules.

Avoid unnecessarily complicated architecture.

⸻

19. External Integrations

Consider the following services where appropriate.

Cloudflare

* DNS.
* CDN.
* Security.
* DDoS protection.
* Optional bot protection.

hCaptcha

* Bot prevention.
* Registration protection.

Mixpanel

* Application analytics.
* Usage statistics.

Analytics must respect the private nature of the platform.

Google Search Console

* Public landing page indexing and SEO where applicable.
* The private application itself must not be publicly indexed.

PageSpeed Insights

* Performance monitoring.

WAVE

* Accessibility testing.

Jotform

* Optional forms or feedback collection.

Sentry

* Error monitoring.

Uptime Monitoring

* Application availability monitoring.

Supabase

* Optional integration where appropriate.
* Avoid duplicating database or authentication responsibilities unnecessarily.
* SQLite should remain the primary database unless the architecture is explicitly changed.

Filestack

* Media upload integration.

GROQ API

* Optional AI-powered features.

AI features should be optional and should not be required for core application functionality.

Cookiebot

* Cookie consent where legally necessary.

Keep all integration credentials in environment variables or a secure secrets manager.

Never commit secrets to GitHub.

⸻

20. API Architecture

Create a versioned REST API.

Use /api/v1/ as the initial API prefix.

Suggested endpoint groups:

* /api/v1/auth
* /api/v1/users
* /api/v1/profiles
* /api/v1/invitations
* /api/v1/posts
* /api/v1/comments
* /api/v1/reactions
* /api/v1/messages
* /api/v1/conversations
* /api/v1/notifications
* /api/v1/uploads
* /api/v1/archive
* /api/v1/hierarchy
* /api/v1/admin
* /api/v1/settings
* /api/v1/backups
* /api/v1/search

Implement:

* Input validation.
* Authentication middleware.
* Permission middleware.
* Rate limiting.
* Consistent error responses.
* API documentation.
* Appropriate logging.

Consider OpenAPI documentation.

Webhooks may be added where useful.

⸻

21. Deployment and Portability

The application should be designed for reliable self-hosted deployment.

A VPS should be the primary deployment target.

The deployment architecture must account for persistent storage.

Important considerations:

* GitHub Pages can host static frontend files but cannot host the Node.js backend or persistent SQLite database.
* Vercel’s typical serverless filesystem is not suitable for a persistent SQLite database without an appropriate external persistence solution.
* A VPS can host Node.js, SQLite, and local media storage.
* Cloud storage should be supported through a storage abstraction where appropriate.

Provide clear deployment documentation.

The application should be portable enough to move between hosting providers without major architectural changes.

⸻

22. GitHub and Development Workflow

Use GitHub for version control.

Maintain:

* A stable main branch.
* Feature branches.
* Clear commits.
* Useful documentation.
* Environment variable examples.
* Database migration history.

Do not commit:

* Passwords.
* API keys.
* Private user data.
* Production databases.
* Unencrypted backups.
* Private media.

Every significant feature should be implemented, tested, and reviewed before being considered complete.

⸻

23. Performance and Reliability

The application should remain responsive as the archive grows.

Prioritize:

* Database indexes.
* Efficient queries.
* Pagination.
* Lazy loading.
* Optimized images.
* Efficient media delivery.
* Caching where appropriate.
* Background processing where useful.
* Error handling.
* Reliable database transactions.

Avoid loading the entire archive or all user content at once.

⸻

24. Accessibility

The application should target WCAG 2.2 AA accessibility.

Implement:

* Keyboard navigation.
* Visible focus states.
* Semantic HTML.
* Appropriate labels.
* Accessible forms.
* Sufficient contrast.
* Screen-reader support.
* Reduced-motion support.
* Accessible dialogs and menus.

The scrapbook aesthetic must not come at the expense of usability.

⸻

25. Additional Feature Ideas

Consider implementing the following features after the core application is stable.

Daily News

A newspaper-style daily summary of what happened on the platform.

Awards

Custom awards for funny, memorable, or significant activity.

Classified Files

A private area for unusual documents, stories, and group lore.

Shared Camera Roll

A centralized collection of photos and videos uploaded by members.

Map

An optional map showing memories or locations associated with posts.

Location sharing must be opt-in.

Yearly Recaps

Automatically generated yearly summaries containing:

* Most active users.
* Most popular posts.
* Most commented posts.
* Most memorable moments.
* Group statistics.
* Photo highlights.

These features should enhance the archive without distracting from the core experience.

⸻

26. Roadmap and Implementation Phases

Build the application incrementally.

Phase 1 — Foundation

* Project setup.
* Backend architecture.
* Frontend architecture.
* SQLite database.
* Migrations.
* Authentication.
* Invitation system.
* Initial deployment.

Phase 2 — Core Social Features

* User profiles.
* Daily posting.
* Media uploads.
* Comments.
* Reactions.
* Daily feed.
* Posting cutoff.

Phase 3 — Archive and Social Features

* Calendar archive.
* Archive search.
* User archives.
* Notifications.
* Private messaging.
* Group conversations.

Phase 4 — Administration

* Admin dashboard.
* User management.
* Invitation management.
* Moderation.
* Audit logs.
* The Regime hierarchy.

Phase 5 — Infrastructure

* Backups.
* Restore functionality.
* Monitoring.
* Security hardening.
* Performance optimization.
* Deployment documentation.

Phase 6 — Advanced Features

* Yearbook.
* On This Day.
* Hall of Fame.
* Hall of Shame.
* Achievements.
* Daily News.
* Yearly recaps.
* Additional themes.
* Optional integrations.

Prioritize a complete, reliable core application before implementing optional extras.

⸻

27. Quality Standards

The application must be production-quality.

Do not create:

* Fake functionality.
* Nonfunctional buttons.
* Placeholder pages presented as completed features.
* Hardcoded credentials.
* Insecure authentication.
* Client-only permission checks.
* Unvalidated uploads.
* Unnecessary duplicated systems.
* Features that silently fail.

Every feature should have:

* A clear purpose.
* Proper implementation.
* Error handling.
* Appropriate validation.
* Security checks.
* Testing.
* Documentation where necessary.

Preserve existing functionality when adding new features.

Use maintainable, modular code.

⸻

28. Testing

Implement automated tests throughout development.

Test:

* Authentication.
* Invitations.
* Permissions.
* Posting.
* Daily cutoff behavior.
* Comments.
* Reactions.
* Archive navigation.
* Search.
* Messaging.
* Uploads.
* Administration.
* Database migrations.
* Backup and restoration.

Include security-focused tests for important access-control boundaries.

Fix failing tests before considering a feature complete.

⸻

29. Final Vision

CollegeShit should become a private digital home for a group of friends.

It should preserve the funny, stupid, memorable, embarrassing, and meaningful parts of college life.

The platform should combine the functionality of a private social network with the personality of a shared scrapbook and the permanence of a digital archive.

The most important principle is that the memories matter.

The application should make it easy to create those memories, preserve them, find them later, and revisit them years down the road.

Build something that feels like it belongs to the group—not another generic social media website.
