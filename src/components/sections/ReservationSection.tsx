import { CheckCircle, MapPinLine, Phone, Clock } from "@phosphor-icons/react";
import { FormEvent, useMemo, useState } from "react";
import { useAuth, useMutation, useUser } from "@animaapp/playground-react-sdk";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { formatDateForInput, getNextAvailableDate } from "@/lib/utils";
import type { ReservationDraft } from "@/types/entities";

type FormState = {
  customerName: string;
  email: string;
  phone: string;
  reservationDate: string;
  reservationTime: string;
  partySize: string;
  specialRequests: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const openingHours = [
  "Tuesday - Saturday: 6:00 PM - 11:00 PM",
  "Sunday: 5:00 PM - 9:00 PM",
  "Monday: Closed",
];

const initialDate = getNextAvailableDate();

export function ReservationSection() {
  const { user } = useUser();
  const { isAnonymous, login, isPending: authPending } = useAuth();
  const { create, isPending, error } = useMutation("Reservation");
  const [form, setForm] = useState<FormState>({
    customerName: user?.name || "",
    email: user?.email || "",
    phone: "",
    reservationDate: formatDateForInput(initialDate),
    reservationTime: "19:30",
    partySize: "2",
    specialRequests: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const minDate = useMemo(() => formatDateForInput(initialDate), []);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!form.customerName.trim())
      nextErrors.customerName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      nextErrors.email = "Please enter a valid email address.";
    if (!/^[0-9+\-\s()]{7,}$/.test(form.phone))
      nextErrors.phone = "Please enter a valid phone number.";
    if (!form.reservationDate)
      nextErrors.reservationDate = "Please select a reservation date.";
    if (!form.reservationTime)
      nextErrors.reservationTime = "Please select a reservation time.";
    const guestCount = Number(form.partySize);
    if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 12)
      nextErrors.partySize = "Party size must be between 1 and 12 guests.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage("");

    if (!validate()) return;

    const payload: ReservationDraft = {
      customerName: form.customerName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      reservationDate: new Date(`${form.reservationDate}T00:00:00`),
      reservationTime: form.reservationTime,
      partySize: Number(form.partySize),
      specialRequests: form.specialRequests.trim() || undefined,
      status: "pending",
    };

    try {
      await create(payload);
      setSuccessMessage(
        "Your reservation request has been received. Our team will confirm availability shortly.",
      );
      setForm({
        customerName: user?.name || "",
        email: user?.email || "",
        phone: "",
        reservationDate: minDate,
        reservationTime: "19:30",
        partySize: "2",
        specialRequests: "",
      });
    } catch {
      return;
    }
  };

  return (
    <SectionContainer
      id="reservations"
      className="bg-charcoal"
      innerClassName="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]"
    >
      <div>
        <p className="meta-label">Reservations</p>
        <div className="gold-divider my-6" />
        <h2 className="text-4xl leading-tight text-cream md:text-5xl">
          Reserve an intimate evening at L’Étoile.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
          Request your preferred date and time below. For chef's table
          inquiries, celebrations, or dietary coordination, include a note and
          our team will respond directly.
        </p>

        {isAnonymous && (
          <div className="mt-8 border border-border p-5">
            <p className="text-sm leading-7 text-cream">
              You may submit a reservation as a guest, or sign in to save your
              details for future visits.
            </p>
            <Button
              type="button"
              onClick={() => login()}
              disabled={authPending}
              className="button-outline-gold mt-4 rounded-none px-5 py-3 text-sm font-normal uppercase tracking-[0.18em]"
            >
              {authPending ? "Opening Sign In" : "Sign In"}
            </Button>
          </div>
        )}

        <Card className="mt-8 rounded-none border border-border bg-card p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="customerName"
                  className="mb-2 block text-sm uppercase tracking-[0.18em] text-cream"
                >
                  Full Name
                </label>
                <Input
                  id="customerName"
                  value={form.customerName}
                  onChange={(e) => handleChange("customerName", e.target.value)}
                  className="field-base rounded-none"
                />
                {errors.customerName ? (
                  <p className="mt-2 text-sm text-gold">
                    {errors.customerName}
                  </p>
                ) : null}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm uppercase tracking-[0.18em] text-cream"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="field-base rounded-none"
                />
                {errors.email ? (
                  <p className="mt-2 text-sm text-gold">{errors.email}</p>
                ) : null}
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm uppercase tracking-[0.18em] text-cream"
                >
                  Phone
                </label>
                <Input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="field-base rounded-none"
                />
                {errors.phone ? (
                  <p className="mt-2 text-sm text-gold">{errors.phone}</p>
                ) : null}
              </div>
              <div>
                <label
                  htmlFor="partySize"
                  className="mb-2 block text-sm uppercase tracking-[0.18em] text-cream"
                >
                  Party Size
                </label>
                <Input
                  id="partySize"
                  type="number"
                  min="1"
                  max="12"
                  value={form.partySize}
                  onChange={(e) => handleChange("partySize", e.target.value)}
                  className="field-base rounded-none"
                />
                {errors.partySize ? (
                  <p className="mt-2 text-sm text-gold">{errors.partySize}</p>
                ) : null}
              </div>
              <div>
                <label
                  htmlFor="reservationDate"
                  className="mb-2 block text-sm uppercase tracking-[0.18em] text-cream"
                >
                  Date
                </label>
                <Input
                  id="reservationDate"
                  type="date"
                  min={minDate}
                  value={form.reservationDate}
                  onChange={(e) =>
                    handleChange("reservationDate", e.target.value)
                  }
                  className="field-base rounded-none"
                />
                {errors.reservationDate ? (
                  <p className="mt-2 text-sm text-gold">
                    {errors.reservationDate}
                  </p>
                ) : null}
              </div>
              <div>
                <label
                  htmlFor="reservationTime"
                  className="mb-2 block text-sm uppercase tracking-[0.18em] text-cream"
                >
                  Time
                </label>
                <Input
                  id="reservationTime"
                  type="time"
                  value={form.reservationTime}
                  onChange={(e) =>
                    handleChange("reservationTime", e.target.value)
                  }
                  className="field-base rounded-none"
                />
                {errors.reservationTime ? (
                  <p className="mt-2 text-sm text-gold">
                    {errors.reservationTime}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="specialRequests"
                className="mb-2 block text-sm uppercase tracking-[0.18em] text-cream"
              >
                Special Requests
              </label>
              <Textarea
                id="specialRequests"
                value={form.specialRequests}
                onChange={(e) =>
                  handleChange("specialRequests", e.target.value)
                }
                className="field-base min-h-[132px] rounded-none"
              />
            </div>

            {error ? (
              <p className="text-sm text-gold">
                We could not submit your reservation request. Please try again
                or call the dining room directly.
              </p>
            ) : null}
            {successMessage ? (
              <p className="text-sm text-cream">{successMessage}</p>
            ) : null}

            <Button
              type="submit"
              disabled={isPending}
              className="button-gold rounded-none px-5 py-3 text-sm font-normal uppercase tracking-[0.18em]"
            >
              {isPending ? "Sending Request" : "Request Reservation"}
            </Button>
          </form>
        </Card>
      </div>

      <aside className="lg:pt-20">
        <Card className="rounded-none border border-border bg-card p-6 md:p-8">
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-3xl text-cream">
                Dining Room Details
              </h3>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                A reservation specialist will confirm seating, allergies, and
                tasting menu details after your request is received.
              </p>
            </div>

            <Separator className="bg-gold-soft" />

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <Clock size={32} weight="regular" className="text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-cream">
                    Opening Hours
                  </p>
                  {openingHours.map((line) => (
                    <p
                      key={line}
                      className="mt-2 text-sm leading-7 text-muted-foreground"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPinLine size={32} weight="regular" className="text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-cream">
                    Location
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    18 Bree Street, Cape Town, 8001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={32} weight="regular" className="text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-cream">
                    Contact
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    reservations@letoile.com
                  </p>
                  <p className="text-sm leading-7 text-muted-foreground">
                    +27 (21) 555-0148
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CheckCircle size={32} weight="regular" className="text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-cream">
                    Reservation Notes
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    Chef's table requests, anniversaries, and tasting menu
                    adjustments are available on confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </aside>
    </SectionContainer>
  );
}
