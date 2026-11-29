import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { RouteStub } from './components/layout/RouteStub';

export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route
            path="/"
            element={
              <RouteStub
                ticket="T-02"
                track="Traveler B2C"
                title="Traveler Landing Page"
                description="Shared Layout Shell (T-01) is active. Next ticket T-02 builds the 7-section B2C landing experience with live destination, stay type, and nights filtering."
              />
            }
          />
          <Route
            path="/hosts"
            element={
              <RouteStub
                ticket="T-06"
                track="Host B2B"
                title="Host SaaS Landing Page"
                description="B2B Host shell wired. Ticket T-06 builds the misty green hero, OTA Commission Calculator, 4-Tab PMS Stage, and Starter/Growth pricing."
              />
            }
          />
          <Route
            path="/stay/:slug"
            element={
              <RouteStub
                ticket="T-03"
                track="Traveler B2C"
                title="Dedicated Property Micro-Site"
                description="Ticket T-03 builds the property gallery, room category selector, sticky 25%/75% ledger, and WhatsApp host modal."
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <RouteStub
                ticket="T-04"
                track="Traveler B2C"
                title="Fast 25% Verified UPI Checkout"
                description="Ticket T-04 captures guest details, simulates verified 25% UPI advance confirmation, and writes directly to bookingStore."
              />
            }
          />
          <Route
            path="/pass/:bookingId"
            element={
              <RouteStub
                ticket="T-05"
                track="Traveler B2C"
                title="Live Digital Guest Pass"
                description="Ticket T-05 renders the QR ticket, printable 5%/18% GST receipt modal, interactive state permit checklist, and host local picks."
              />
            }
          />
          <Route
            path="/onboard"
            element={
              <RouteStub
                ticket="T-08"
                track="Host B2B"
                title="60-Second Host Setup Wizard"
                description="Ticket T-08 lets new Northeast property owners publish a live /stay/:slug micro-site into localStorage in three steps."
              />
            }
          />
          <Route
            path="/dashboard"
            element={
              <RouteStub
                ticket="T-07"
                track="Host B2B"
                title="Host Front-Desk Mobile PMS"
                description="Ticket T-07 renders the live Room Calendar synced with Traveler bookings + MMT/Airbnb iCal blocks, Walk-ins, FRRO Form III export, and 1-Tap GST Billing."
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
