import { request } from "@playwright/test";

(async () => {
    const apicontext = await request.newContext({
        baseURL: "https://jsonplaceholder.typicode.com/",
        extraHTTPHeaders: {
            'Content-Type': 'application/json',
        }
    });

    const postResponse = await apicontext.post('/posts', {
        data: {
            title: 'foo',
            body: 'bar',
            userId: 1,
        }
    });
    console.log('POST Status:', postResponse.status());
    const postData = await postResponse.json();
    console.log('POST Response Data:', postData);

    const getResponse = await apicontext.get('/posts/1');
    console.log('GET Status:', getResponse.status());
    const getData = await getResponse.json();
    console.log('GET Response Data:', getData);

    const putResponse = await apicontext.put('/posts/1', {
        data: {
            id: 1,
            title: 'foo_updated',
            body: 'bar_updated',
            userId: 1,
        }
    });
    console.log('PUT Status:', putResponse.status());
    const putData = await putResponse.json();
    console.log('PUT Response Data:', putData);

    const deleteResponse = await apicontext.delete('/posts/1');
    console.log('DELETE Status:', deleteResponse.status());
    const deleteData = await deleteResponse.json();
    console.log('DELETE Response Data:',deleteData);

    await apicontext.dispose();
})();