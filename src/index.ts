// Worker with intentional TypeScript errors

interface User {
  id: number;
  name: string;
}

export default {
  async fetch(request: Request): Promise<Response> {
    const user: User = {
      id: "not-a-number",  // ERROR: Type 'string' not assignable to 'number'
      name: 123,           // ERROR: Type 'number' not assignable to 'string'
    };

    // ERROR: Property 'email' does not exist on type 'User'
    console.log(user.email);

    // ERROR: Cannot find name 'undeclaredVariable'
    return new Response(undeclaredVariable);
  }
};
