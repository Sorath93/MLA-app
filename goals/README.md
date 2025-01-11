# Goals Service

This Goals Service provides API endpoints to manage user goals. It allows users to create, update, and delete goals, as well as track their progress.

## Current Features

At present, the Goals Service provides the following features:

- Check health status of the service
- Submit an example goal
- Create a new goal
- Retrieve all goals for a user

## API Endpoints

### Health Check

Method: `GET`
URL: `/health`

### Submit Example Goal

Method: `POST`
URL: `/example`

### Create a Goal

Method: `POST`
URL: `/goals/add`

### Get All Goals for a User

Method: `GET`
URL: `/goals/?user={username}`

For detailed API documentation, you can access the Swagger UI at the `/docs` endpoint.
