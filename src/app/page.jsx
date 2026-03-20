import Image from "next/image";
import FetchServer from "./fetchdata/FetchServer";
import ClientFetch from "./fetchdata/ClientFetch";

export default function Home() {
  return (
    <div>
      {/* <FetchServer /> */}
      <ClientFetch />
    </div>
  );
}
