
import { useEffect, useState } from "react";
import {
  Snowflake,
  Heart,
  Package,
  MapPin,
  HandHeart,
  ArrowRight,
  Gift,
  ImagePlus
} from "lucide-react";

// Backend URL: Localhost during development, deployed URL in production
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5001"
).replace(/\/+$/, "");

const API_URL = `${API_BASE_URL}/api/donations`;
const UPLOAD_URL = `${API_BASE_URL}/api/uploads`;

function App() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  const [form, setForm] = useState({
    donorName: "",
    donorEmail: "",
    item: "Blankets",
    quantity: 1,
    city: ""
  });

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [messageType, setMessageType] = useState("");

  const fetchDonations = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load donations.");
      }

      if (data.success) {
        setDonations(data.donations);
      }
    } catch (error) {
      setMessage(error.message || "Unable to connect to the server.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });

    setMessage("");
    setMessageType("");
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    setMessage("");
    setMessageType("");

    if (!file) {
      setSelectedImage(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      setMessageType("error");
      event.target.value = "";
      setSelectedImage(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be 5 MB or less.");
      setMessageType("error");
      event.target.value = "";
      setSelectedImage(null);
      return;
    }

    setSelectedImage(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setMessage("");
    setMessageType("");

    try {
      let imageKey = "";

      // Upload image to AWS S3 if selected
      if (selectedImage) {
        const imageFormData = new FormData();
        imageFormData.append("image", selectedImage);

        const uploadResponse = await fetch(UPLOAD_URL, {
          method: "POST",
          body: imageFormData
        });

        const uploadData = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadData.success) {
          throw new Error(
            uploadData.errorMessage ||
            uploadData.message ||
            "Image upload failed."
          );
        }

        imageKey = uploadData.imageKey;
      }

      // Save donation details and S3 image key
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          quantity: Number(form.quantity),
          imageKey
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to register donation.");
      }

      setMessage("Thank you! Your donation has been registered.");
      setMessageType("success");

      setForm({
        donorName: "",
        donorEmail: "",
        item: "Blankets",
        quantity: 1,
        city: ""
      });

      setSelectedImage(null);

      const fileInput = document.getElementById("donationImage");

      if (fileInput) {
        fileInput.value = "";
      }

      await fetchDonations();

    } catch (error) {
      setMessage(error.message || "Something went wrong.");
      setMessageType("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#home" className="flex items-center gap-2 text-2xl font-bold text-blue-900">
            <Snowflake className="text-cyan-500" />
            WinterAid
          </a>

          <div className="hidden items-center gap-8 font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-blue-700">Home</a>
            <a href="#donations" className="hover:text-blue-700">Donations</a>
            <a href="#donate" className="hover:text-blue-700">Donate</a>
          </div>

          <a
            href="#donate"
            className="rounded-full bg-blue-900 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-800"
          >
            Donate Now
          </a>

        </nav>
      </header>

      <main>

        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-800 px-6 py-24 text-white"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
                <Snowflake size={16} />
                Spreading warmth this winter
              </div>

              <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
                Share Warmth.
                <br />
                <span className="text-cyan-300">Change Lives.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
                Help people stay warm this winter. Donate blankets, jackets and
                essential winter clothing to communities that need them.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#donate"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-blue-950 transition hover:bg-cyan-100"
                >
                  Donate Items
                  <ArrowRight size={18} />
                </a>

                <a
                  href="#donations"
                  className="rounded-full border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white/10"
                >
                  Explore Donations
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur">

                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-300 text-blue-950">
                  <HandHeart size={42} />
                </div>

                <h2 className="text-3xl font-bold">
                  A little kindness goes a long way.
                </h2>

                <p className="mt-4 leading-7 text-blue-100">
                  Every blanket, jacket and warm sweater can make someone's
                  winter safer and more comfortable.
                </p>

                <div className="mt-8 flex items-center gap-3 text-cyan-200">
                  <Heart size={20} fill="currentColor" />
                  <span className="font-semibold">
                    Give warmth. Give hope.
                  </span>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* Features */}
        <section className="mx-auto grid max-w-7xl gap-5 px-6 py-12 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Gift className="mb-4 text-cyan-600" size={32} />
            <h3 className="text-xl font-bold">Donate Essentials</h3>
            <p className="mt-2 text-slate-500">
              Share winter clothing and blankets with people in need.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Package className="mb-4 text-cyan-600" size={32} />
            <h3 className="text-xl font-bold">Track Donations</h3>
            <p className="mt-2 text-slate-500">
              View the winter items registered on our platform.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <HandHeart className="mb-4 text-cyan-600" size={32} />
            <h3 className="text-xl font-bold">Support Communities</h3>
            <p className="mt-2 text-slate-500">
              Help connect available resources with winter needs.
            </p>
          </div>

        </section>

        {/* Donation Form */}
        <section id="donate" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mx-auto max-w-2xl">

            <div className="mb-8 text-center">
              <p className="font-bold uppercase tracking-widest text-cyan-700">
                Make a difference
              </p>

              <h2 className="mt-2 text-4xl font-extrabold text-blue-950">
                Donate Winter Essentials
              </h2>

              <p className="mt-3 text-slate-500">
                Fill in the details to register your donation.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl bg-white p-8 shadow-lg"
            >

              <div>
                <label className="mb-2 block font-semibold">Your Name</label>
                <input
                  required
                  name="donorName"
                  value={form.donorName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold">Email Address</label>
                <input
                  required
                  type="email"
                  name="donorEmail"
                  value={form.donorEmail}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block font-semibold">Winter Item</label>
                  <select
                    name="item"
                    value={form.item}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
                  >
                    <option>Blankets</option>
                    <option>Winter Jackets</option>
                    <option>Sweaters</option>
                    <option>Gloves</option>
                    <option>Woollen Socks</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block font-semibold">Quantity</label>
                  <input
                    required
                    type="number"
                    min="1"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block font-semibold">City</label>
                <input
                  required
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500"
                />
              </div>

              {/* Optional Image Upload */}
              <div>
                <label className="mb-2 flex items-center gap-2 font-semibold">
                  <ImagePlus size={19} className="text-cyan-700" />
                  Donation Image (Optional)
                </label>

                <input
                  id="donationImage"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-50 file:px-4 file:py-2 file:font-semibold file:text-cyan-800"
                />

                <p className="mt-2 text-sm text-slate-500">
                  Upload a photo of your winter donation. Maximum size: 5 MB.
                </p>

                {selectedImage && (
                  <p className="mt-2 text-sm font-medium text-green-700">
                    Selected: {selectedImage.name}
                  </p>
                )}
              </div>

              {message && (
                <p
                  role="status"
                  className={`rounded-xl p-3 text-sm font-medium ${
                    messageType === "error"
                      ? "bg-red-50 text-red-700"
                      : "bg-cyan-50 text-blue-900"
                  }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-blue-900 py-4 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? selectedImage
                    ? "Uploading Image & Submitting..."
                    : "Submitting..."
                  : "Submit Donation"}
              </button>

            </form>
          </div>
        </section>

        {/* Available Donations */}
        <section id="donations" className="bg-white px-6 py-16">
          <div className="mx-auto max-w-7xl">

            <div className="mb-10 text-center">
              <p className="font-bold uppercase tracking-widest text-cyan-700">
                Community contributions
              </p>

              <h2 className="mt-2 text-4xl font-extrabold text-blue-950">
                Available Donations
              </h2>

              <p className="mt-3 text-slate-500">
                Winter essentials registered by our donors.
              </p>
            </div>

            {loading ? (
              <p className="text-center text-slate-500">
                Loading donations...
              </p>
            ) : donations.length === 0 ? (
              <p className="text-center text-slate-500">
                No donations available yet. Be the first to contribute!
              </p>
            ) : (

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {donations.map((donation) => (
                  <article
                    key={donation._id}
                    className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >

                    {donation.imageUrl ? (
                      <img
                        src={donation.imageUrl}
                        alt={`${donation.item} donation`}
                        className="h-52 w-full object-cover"
                        loading="lazy"
                      />
                    ) : null}

                    <div className="p-6">

                      <div className="mb-4 flex items-center justify-between">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800">
                          <Package size={24} />
                        </div>

                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                          {donation.status}
                        </span>

                      </div>

                      <h3 className="text-xl font-bold text-blue-950">
                        {donation.item}
                      </h3>

                      <p className="mt-2 text-slate-600">
                        Quantity: {donation.quantity}
                      </p>

                      <p className="mt-2 flex items-center gap-2 text-slate-500">
                        <MapPin size={16} />
                        {donation.city}
                      </p>

                      <p className="mt-4 border-t border-slate-200 pt-4 text-sm text-slate-500">
                        Donated by {donation.donorName}
                      </p>

                    </div>
                  </article>
                ))}

              </div>
            )}

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-blue-950 px-6 py-10 text-center text-blue-100">

        <div className="flex items-center justify-center gap-2 text-2xl font-bold text-white">
          <Snowflake className="text-cyan-300" />
          WinterAid
        </div>

        <p className="mt-3">
          Together, we can make every winter warmer.
        </p>

        <p className="mt-6 text-sm text-blue-300">
          © 2026 WinterAid. Built with care.
        </p>

      </footer>

    </div>
  );
}

export default App;
