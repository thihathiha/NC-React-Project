import { Link } from "react-router"

function Error() {
  return (
    <>
        <div className="grow flex flex-col justify-center items-center">
            <h1 className="font-bold text-4xl lg:text-5xl">404 Not Found</h1>
            <p className="my-4 lg:text-xl">Oops! The page you're looking for doesn't exist.</p>
            <Link to="/" className="bg-blue-400 text-white px-4 py-2 rounded-md">Go Back Home</Link>
        </div>
    </>
  )
}

export default Error