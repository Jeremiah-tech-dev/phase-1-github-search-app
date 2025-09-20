function searchGitHubRepos(query) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}`;
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => data.items)
        .catch(error => {
            console.error('Error fetching data from GitHub API:', error);
            throw error;
        });
}   

document.getElementById('searchForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const query = document.getElementById('searchInput').value;
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = 'Loading...';

    searchGitHubRepos(query)
        .then(repos => {
            if (repos.length === 0) {
                resultsDiv.innerHTML = 'No repositories found.';
                return;
            }
            const listItems = repos.map(repo => `
                <li></li>
                    <a href="${repo.html_url}" target="_blank">${repo.full_name}</a>
                    <p>${repo.description || 'No description'}</p>
                </li>
            `);
            resultsDiv.innerHTML = `<ul>${listItems.join('')}</ul>`;
        })
        .catch(error => {
            resultsDiv.innerHTML = 'Error fetching repositories.';
            console.error('Error fetching repositories:', error);
        }); 
});