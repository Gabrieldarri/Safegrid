# ADR 3: Backend / Database Choice!

## Context

The SafeGrid application requires a backend solution that supports authentication, data synchronization, and cloud-based storage while still allowing the application to function offline when needed.

One option would be to build a custom backend API together with a self-managed database. This approach would provide full flexibility and control over the architecture, but it would also increase development time, infrastructure complexity, and maintenance responsibilities.

Another option is to use a Backend-as-a-Service (BaaS) platform that provides a managed database, authentication, and API access out of the box. This reduces the amount of backend infrastructure that needs to be developed and maintained.

Supabase was considered because it provides a hosted PostgreSQL database, authentication services, real-time capabilities, and client libraries that integrate directly with React Native applications. Using the Supabase client library allows the application to communicate directly with the backend services without requiring a separate custom API layer.

In addition, Legend-State was considered as an all-in-one state management and synchronization solution. Legend-State provides local-first state management with built-in synchronization support, making it well suited for an offline-first application architecture. It simplifies handling cached data, local persistence, and synchronization between the client and Supabase.

Together, Supabase and Legend-State provide a lightweight architecture that supports offline functionality while reducing backend complexity.

## Decision

We have decided to use Supabase as the backend and database solution for the SafeGrid application.

The application will use the Supabase client library directly within the React Native application to handle authentication, database communication, and synchronization. A separate custom backend API will not be implemented unless future requirements make it necessary.

We will also use Legend-State as the primary state management and synchronization library. Legend-State will manage local application state, offline persistence, and synchronization flows between the client and Supabase.

This architecture supports the offline-first requirements of the application while reducing development complexity and improving development speed.

## Status

Accepted

## Consequences

- Faster backend development through managed services.
- Reduced infrastructure and maintenance responsibilities.
- Direct integration between the mobile application and database services.
- Built-in support for authentication and real-time functionality through Supabase.
- Centralized state management and synchronization through Legend-State.
- Improved offline-first support with local persistence and sync handling.
- Dependency on the Supabase and Legend-State ecosystems.
- Less flexibility compared to a fully custom backend architecture.
- Business logic handled primarily in the frontend application.
- Potential future need for a dedicated backend layer if application complexity grows.
