import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider } from 'react-router';
import App from './App.jsx'
import { AuthProvider } from './features/auth/authContext'
import AppTheme from './features/theme/themeContext'
import NotFoundPage from './features/error/NotFoundPage.jsx';
import WorkspacePage from './features/workspace/WorkspacePage.jsx';
import MindMapEditorPage from './features/mindmap/MindMapEditorPage.jsx';

const router = createHashRouter([
  {
    Component: App,
    children: [
      {
        index: true,
        Component: WorkspacePage,
      },
      {
        path: 'document/:id',
        Component: MindMapEditorPage,
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppTheme>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </AppTheme>
  </StrictMode>,
)