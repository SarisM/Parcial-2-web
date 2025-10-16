export default function getCooments() {
    return fetch('https://jsonplaceholder.typicode.com/posts/1/comments')
        .then(response => response.json())
        .then(data => data)
        .catch(error => {
            console.error('Error fetching books:', error);
            throw error;
        });
}