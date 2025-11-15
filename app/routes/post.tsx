import { Form, Link, NavLink, redirect, useFetcher, useNavigate, useNavigation } from "react-router";
import type { Route } from "./+types/post";

export async function clientLoader({ params }: Route.LoaderArgs) {
  const postId = params.postId;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  const post = await res.json();
  return { post };
}

export function HydrateFallback() {
  return <p>Loading Post...</p>;
}

export async function clientAction({ params }: Route.ClientActionArgs) {
  try {
    const postId = params.postId;
    await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
      method: 'DELETE',
    });
    return { isDeleted: true };
  } catch {
    return { isDeleted: false };
  }
  // return redirect('/');
}

export default function Post({ loaderData }: Route.ComponentProps) {
  const { post } = loaderData;
  const fetcher = useFetcher();
  const navigate = useNavigate();
  const navigation = useNavigation();

  const isDeleted = fetcher.data?.isDeleted;
  const isDeleting = fetcher.state !== "idle";
  const isNavigating = Boolean(navigation.location);

  if (isNavigating) {
    return <p>Processing...</p>;
  }

  return (
    <div className="px-4 py-5">
      {!isDeleted && <>
        <h1 className="text-5xl text-white">{post.title}</h1>
        <p className="mt-4 text-body">{post.body}</p>
        <NavLink to="/">Back to Posts</NavLink>
        </>}
      
      {/* Only redirect with navigate. */}
      <br />
      <button
        onClick={() => navigate('/finances')}
        className="mt-8 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">Redirect to finances</button>

      <fetcher.Form method="delete" className="mt-8">
        <button type="submit" className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded cursor-pointer disabled:opacity-50" disabled={isDeleting}>Delete Post</button>
      </fetcher.Form>
    </div>
  )
}