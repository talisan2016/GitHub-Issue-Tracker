
document.getElementById('search-btn').addEventListener('input', function() {
    const searchQuery = this.value.toLowerCase().trim();
    
    if (searchQuery === '') {
        displayAllIssue(issues);
        return;
    }
    
    const filteredIssues = issues.filter(issue => 
        issue.title.toLowerCase().includes(searchQuery)
    );
    
    displayAllIssue(filteredIssues);
});
