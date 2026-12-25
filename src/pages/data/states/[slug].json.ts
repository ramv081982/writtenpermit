import type { APIRoute } from 'astro';
import { STATE_SPECS } from '../../../data/states';

export function getStaticPaths() {
  return STATE_SPECS.map((spec) => ({
    params: { slug: spec.slug },
    props: { questions: spec.questions },
  }));
}

export const GET: APIRoute = ({ props }) => {
  return new Response(JSON.stringify(props.questions), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
