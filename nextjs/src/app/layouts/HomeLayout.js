// The home page draws its own full-width background (src/app/home.css), so no padding or max width here.
export default function HomeLayout({ children }) {
  return <body className="bg-[#10131a]">{children}</body>;
}
