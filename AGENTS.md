# Project rules

- Course access duration lives on courses.access_duration_days (null = lifetime); a BEFORE INSERT trigger on enrollments sets expires_at and turns repeat inserts into renewals (only server/admin/free-course callers may extend) — why: every payment path renews consistently without per-path code.
- Keep floating-tool offsets, safe-area sizing, and the reserved content lane together in global CSS — why: both chat tools remain aligned without covering page text across viewport sizes.
