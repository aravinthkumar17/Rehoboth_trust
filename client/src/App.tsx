import { Navigate, Route, Routes } from "react-router-dom";

// Temporary placeholder for every route while the real Next.js pages are
// ported one by one — confirms the full URL map resolves before any page
// content is migrated. Each gets replaced with its real component in a
// later step.
function RouteStub({ name }: { name: string }) {
  return <div style={{ padding: 24 }}>Route stub: {name}</div>;
}

function LocaleRoutes() {
  return (
    <Routes>
      <Route index element={<RouteStub name="home" />} />
      <Route path="about" element={<RouteStub name="about" />} />
      <Route path="contact" element={<RouteStub name="contact" />} />
      <Route path="donate" element={<RouteStub name="donate" />} />
      <Route path="get-involved" element={<RouteStub name="get-involved" />} />
      <Route path="media" element={<RouteStub name="media" />} />
      <Route path="our-work" element={<RouteStub name="our-work" />} />
      <Route
        path="our-work/:slug"
        element={<RouteStub name="our-work/:slug" />}
      />
      <Route path="stories" element={<RouteStub name="stories" />} />
      <Route
        path="stories/:slug"
        element={<RouteStub name="stories/:slug" />}
      />
      <Route
        path="privacy-policy"
        element={<RouteStub name="privacy-policy" />}
      />
      <Route
        path="refund-policy"
        element={<RouteStub name="refund-policy" />}
      />
      <Route path="terms" element={<RouteStub name="terms" />} />
      <Route path="transparency" element={<RouteStub name="transparency" />} />
      <Route path="*" element={<RouteStub name="locale-not-found" />} />
    </Routes>
  );
}

function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<RouteStub name="admin/login" />} />
      <Route index element={<RouteStub name="admin/dashboard" />} />
      <Route path="banners" element={<RouteStub name="admin/banners" />} />
      <Route
        path="banners/new"
        element={<RouteStub name="admin/banners/new" />}
      />
      <Route
        path="banners/:id"
        element={<RouteStub name="admin/banners/:id" />}
      />
      <Route path="news" element={<RouteStub name="admin/news" />} />
      <Route path="news/new" element={<RouteStub name="admin/news/new" />} />
      <Route path="news/:id" element={<RouteStub name="admin/news/:id" />} />
      <Route path="stories" element={<RouteStub name="admin/stories" />} />
      <Route
        path="stories/new"
        element={<RouteStub name="admin/stories/new" />}
      />
      <Route
        path="stories/:id"
        element={<RouteStub name="admin/stories/:id" />}
      />
      <Route path="inquiries" element={<RouteStub name="admin/inquiries" />} />
      <Route path="settings" element={<RouteStub name="admin/settings" />} />
    </Routes>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path=":locale/*" element={<LocaleRoutes />} />
      <Route path="admin/*" element={<AdminRoutes />} />
      <Route path="*" element={<RouteStub name="not-found" />} />
    </Routes>
  );
}
