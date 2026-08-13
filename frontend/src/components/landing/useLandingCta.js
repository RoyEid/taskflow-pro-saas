import useAuth from "../../context/useAuth";

/* Resolves the landing page call-to-action against the current session.

   Always returns ready targets immediately so above-the-fold CTA buttons
   render on first paint without delay or skeleton shells. Default guest
   targets are returned while loading or unauthenticated, and automatically
   update if a verified user session is resolved. */
function useLandingCta() {
  const { user } = useAuth();

  if (user) {
    return {
      ready: true,
      primary: { label: "Go to Dashboard", to: "/dashboard" },
      secondary: null,
    };
  }

  return {
    ready: true,
    primary: { label: "Get started", to: "/register" },
    secondary: { label: "Sign in", to: "/login" },
  };
}

export default useLandingCta;
