/**
 * Function only for mocking API calls, 
 * simulating a delay of 2 seconds 
 * before returning the provided data.
 */
async function mockApi<T>(data: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), 2000);
  });
}

export default mockApi;