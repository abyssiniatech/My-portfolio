export default function ContactPage() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
      <form className="max-w-lg mx-auto space-y-4">
        <input type="text" placeholder="Your Name" className="border p-2 w-full" />
        <input type="email" placeholder="Your Email" className="border p-2 w-full" />
        <textarea placeholder="Message" className="border p-2 w-full"></textarea>
        <button type="submit" className="btn btn-primary">Send</button>
      </form>
    </div>
  );
}
