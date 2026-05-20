# ADR 1: Platform Choice

## Context

We are building an app for state of emergency where access to offline resources and functionality is critical. The app should also be easily accessible and usable for people across different age groups.

One option is to create the application as a Progressive Web App (PWA). A PWA is relatively easy to develop and distribute since it does not require deployment through an app store. To achieve the best functionality, users would need to save the PWA to their device’s home screen. However, PWAs also have several drawbacks, such as limited access to device features, lower user familiarity with installation, challenges with push notifications, and more complex architecture for reliable offline database functionality.

Another option is to build the application as a cross-platform mobile app. This approach provides a more native app experience, better performance for mobile interactions, and improved handling of local storage and data synchronization. It is also more familiar for most users to install and use. The disadvantages include more complex deployment processes through app stores, additional build steps for different platforms, and slower release cycles for updates and new features. In critical situations, installation may also be more difficult if access to app stores is limited.

## Decision

We have decided to build the application as a cross-platform mobile app. This approach provides a more native user experience and better integration with device features such as notifications and maps. It also offers stronger support for local storage, which is essential for storing and synchronizing offline data.

## Status

Accepted

## Consequences

- Better support for offline functionality and local data storage.
- Improved access to native device features such as notifications and location services.
- More familiar installation experience for users.
- Increased complexity in deployment and maintenance due to app store requirements.
- Additional platform-specific build and release processes.
- Slower rollout of updates compared to a web-based solution.
