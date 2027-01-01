---
status: accepted
---

# Python renders the pages, with small scripts for interaction

Decided in [issue 8](https://github.com/RamadhaRanuh/TutorDek-Software-Engineer/issues/8).

The redesign needs shared components and a real URL for every screen. Its main screens depend on the request: the booking sentence arrives filled in from the URL, and tutor lists show live free hours. We render pages in Python with Jinja templates and add small, unbundled JavaScript modules for sheets, practice and the study room. A static build cannot include request data in its HTML, and it would make Node necessary to run the project from source.

## Considered options

- **SvelteKit, static output:** the best fit for shared state in the browser, and the stronger choice for showing component-framework skill. Rejected because the main screens would start with a loading state, and every live screen would need a read endpoint.
- **Astro, static output:** very light for content pages. Rejected because booking, tutors, practice and sessions would mostly become islands.

## Consequences

- Python templates own all markup. Scripts swap rendered parts and call the JSON API for actions; they do not build a second copy of the markup.
- The API, session cookie and CSRF checks stay on one origin. Errors gain a machine-readable code.
- The project gains its first Python dependency. Running it takes `python -m pip install -r requirements.txt`, then `python server.py`. Node is needed only for tests, and no built output is committed.
- There are no shared types between Python and JavaScript, so tests must cover the contract.
- Changing later means rewriting the templates, but not the API or database.
- Hosting is a separate choice and does not depend on this one.
