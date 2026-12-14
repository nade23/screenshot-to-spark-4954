CREATE TABLE public.vitiligo_waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  consent boolean NOT NULL DEFAULT false,
  consent_text text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT vitiligo_waitlist_email_format CHECK (char_length(email) <= 254 AND position('@' in email) > 1),
  CONSTRAINT vitiligo_waitlist_consent_required CHECK (consent = true),
  CONSTRAINT vitiligo_waitlist_email_unique UNIQUE (email)
);

GRANT SELECT ON public.vitiligo_waitlist TO authenticated;
GRANT ALL ON public.vitiligo_waitlist TO service_role;

ALTER TABLE public.vitiligo_waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins read vitiligo waitlist"
ON public.vitiligo_waitlist
FOR SELECT
TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE INDEX vitiligo_waitlist_created_at_idx ON public.vitiligo_waitlist (created_at DESC);