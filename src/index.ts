export default {
  async fetch(request: Request): Promise<Response> {
    return new Response("Hello from build-test-1!");
  }
};
