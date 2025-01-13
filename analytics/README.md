# Analytics Service

The Analytics Service provides endpoints that allow you to retrieve aggregated exercise data.

## Current Features

At present, the Analytics Service provides the following features:

- Total duration of each exercise type grouped by users
- Total duration of each exercise type for a specific user
- Weekly exercise duration for a specific user, grouped by exercise type

## API Endpoints

### Total Duration of Each Exercise Type Grouped by Users

Method: `GET`
URL: `/stats`

### Total Duration of Each Exercise Type for a Specific User

Method: `GET`
URL: `/stats/?username={username}`

### Weekly Exercise Duration for a Specific User, Grouped by Exercise Type

Method: `GET`
URL: `/stats/weekly/?username={username}&start={start_date}&end={end_date}`
