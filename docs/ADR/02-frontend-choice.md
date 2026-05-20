# ADR 2: Frontend Technology Choice

## Context

The SafeGrid application requires a frontend solution that supports both Android and iOS while maintaining a consistent user experience across platforms. Since the application is designed for state of emergency and offline usage, performance, local storage support, and access to native device features are important requirements.

One option would be to develop separate native applications for each platform. This would provide the highest level of platform-specific optimization and native integration, but it would significantly increase development time, maintenance effort, and overall project complexity.

Another option is to use a cross-platform framework that allows a shared codebase across platforms. This reduces development overhead while still providing access to native functionality and acceptable mobile performance.

React Native with Expo was considered because it enables cross-platform mobile development using a single JavaScript/TypeScript codebase. It integrates well with native device features, has strong community support, and allows faster development compared to fully native solutions. It also aligns well with the team's existing frontend experience with React-based technologies.

## Decision

We have decided to use React Native with Expo as the frontend framework for the SafeGrid application.

React Native with Expo provides a balance between development efficiency and native mobile functionality. It supports cross-platform development for Android and iOS while still allowing integration with important native features such as offline storage, notifications, location services, and device APIs.

Using React Native with Expo also enables faster iteration and easier maintenance through a shared codebase.

## Status

Accepted

## Consequences

- Shared codebase across Android and iOS platforms.
- Faster development and maintenance compared to separate native applications.
- Good support for native mobile features and offline functionality.
- Easier onboarding for developers familiar with React.
- Dependency on the React Native ecosystem and third-party libraries.
- Some platform-specific features may still require native code.
- Potential performance limitations compared to fully native applications in certain scenarios.
