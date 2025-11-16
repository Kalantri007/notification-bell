# Notification Bell Component

A React component that displays a notification bell icon with a badge counter and dropdown list.

## Features

- ✅ Fetches notifications on component mount
- ✅ Displays unread count badge on bell icon
- ✅ Click bell to toggle dropdown
- ✅ "Mark all as read" functionality
- ✅ Updates UI optimistically after marking as read
- ✅ Loading and error state handling
- ✅ Responsive styling with hover effects

## State Management

The component manages the following state:

- `notifications`: Array of notification objects
- `isOpen`: Boolean for dropdown visibility
- `loading`: Boolean for loading state during fetch
- `error`: String for error messages

## API Integration

### GET /api/notifications
Fetches all notifications on component mount.

**Response:**
```json
[
  { "id": 1, "text": "New comment on your post", "read": false },
  { "id": 2, "text": "Build succeeded", "read": true }
]
```

### POST /api/notifications/mark-all-read
Marks all notifications as read.

**Response:**
```json
{ "success": true }
```

## Usage

```jsx
import NotificationBell from './NotificationBell';

function Header() {
  return (
    <header>
      <h1>My App</h1>
      <NotificationBell />
    </header>
  );
}
```

## Component Behavior

1. **On Mount**: Automatically fetches notifications via `useEffect`
2. **Badge Display**: Shows count of unread notifications (disappears when 0)
3. **Bell Click**: Toggles dropdown open/closed
4. **Mark All Read**: 
   - Calls POST API endpoint
   - Updates all notifications to `read: true`
   - Badge count updates automatically
   - Button hidden when no unread notifications

## Styling

The component includes:
- Notification badge with red background
- Dropdown with shadow and border
- Visual distinction between read/unread notifications
- Hover effects and transitions
- Responsive max-height with scroll for many notifications
