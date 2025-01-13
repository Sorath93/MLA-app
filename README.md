# MLA Fitness App

<!-- TOC -->

- [MLA Fitness App](#mla-fitness-app)
  _ [Introduction](#introduction)
  _ [Current Features](#current-features)
  - [Building entire project with Docker Compose](#building-entire-project-with-docker-compose)
    - [Start existing containers (no rebuild of images)](#start-existing-containers-no-rebuild-of-images)
      - [Spinning up a single service](#spinning-up-a-single-service)
      - [Shutting down a service](#shutting-down-a-service)
  - [Running Unit Tests](#running-unit-tests)
    - [Goals](#goals)
    - [Analytics](#analytics)
    - [Activity Tracking](#activity-tracking)
    - [Auth Service](#auth-service)
    - [Frontend](#frontend)
  - [MongoDB](#mongodb)
    - [spin up MongoDB without docker-compose:](#spin-up-mongodb-without-docker-compose)
    - [Spin up MongoDB with docker-compose:](#spin-up-mongodb-with-docker-compose)
      - [Connect to MongoDB](#connect-to-mongodb)
  - [Development without using Docker-Compose](#development-without-using-docker-compose)
    - [Running Node.js Activity Tracker](#running-nodejs-activity-tracker)
    - [Running Flask application](#running-flask-application)
      - [Analytics](#analytics-1)
      - [Goals](#goals-1)
    - [Running Java application](#running-java-application)
    - [Start the Frontend](#start-the-frontend)
  - [Development in Github Codespaces](#development-in-github-codespaces)
    - [Starting a new Devcontainer](#starting-a-new-devcontainer)
    - [Check needed packages are installed:](#check-needed-packages-are-installed)
  - [Deployment](#deployment)
  <!-- TOC -->

### Introduction

A simple and interactive fitness tracking application built with multiple microservices and programming languages. This application allows users to track their exercises and monitor their progress over time.

The Activity Tracking functionality uses the MERN stack (MongoDB, Express.js, React, Node.js), the Analytics service uses Python/Flask, the Goals service uses Python/Flask, and the Authentication Microservice using Java.

![Screenshot](screenshots/frontpage.png)

### Current Features

- User registration for personalized tracking
- Log various types of exercises with descriptions, duration, and date
- See weekly and overall statistics
- Set and track goals
- Interactive UI with Material-UI components
- Real-time data persistence with MongoDB

## Building entire project with Docker Compose

```sh
docker-compose up --build
```

### Start existing containers (no rebuild of images)

```sh
docker-compose up
```

#### Spinning up a single service

```sh
docker-compose up [servicename]
```

#### Shutting down a service

```sh
docker-compose down [servicename]
```

## Running Unit Tests

#### Goals

1. It is recommended to use a virtual environment to avoid conflicts with other Python projects. In order to know which Python version to use for the virtual environment, check the Dockerfile in the goals directory. Once you have an environment set up and activated, run the following command inside the goals directory:

   ```sh
   pip install -r requirements.txt
   ```

2) Then run the following command:

   ```sh
   python -m unittest discover ./tests
   ```

#### Analytics

1. It is recommended to use a virtual environment to avoid conflicts with other Python projects. In order to know which Python version to use for the virtual environment, check the Dockerfile in the analytics directory. Once you have an environment set up and activated, run the following command inside the analytics directory:
   ```sh
   pip install -r requirements.txt
   ```
2. Then run the following command:
   ```sh
   python -m unittest discover ./tests
   ```

#### Activity Tracking

The application uses a Node.js server for activity tracking. If you decide to spin up the microservices individually you will need to first make sure you are located in the activity tracking directory:

```sh
cd activity-tracking
```

Then you will need to run the following command first to bypass conflicting dependencies in the package.json :

```sh
npm install  --legacy-peer-deps
```

After running this command you can start running the activity tracking unit tests by running the following command:

```sh
npm run test -- --passWithNoTests
```

To generate an activity tracking code coverage report, which will be available to view in the folder location activity-tracking/coverage/cobertura-coverage.xml, run the following command:

```sh
npm run test -- --coverage --coverageDirectory=./coverage --coverageReporters=cobertura
```

#### Auth Service

To run unit tests for the auth service you can open IntellJ and run the test by right clicking on the test folder. This will run all the tests. In order to see the coverage you can also run "Test with Coverage"

Example of test coverage so far below:

![image](https://github.com/user-attachments/assets/3d05dfaa-6a0e-49c9-b1df-0b5c13de3bad)

#### Frontend

The application uses a React frontend. If you decide to spin up the microservices individually you will need to first make sure you are located in the frontend directory:

```sh
cd frontend
```

Then you will need to run the following command first to bypass conflicting dependencies in the package.json :

```sh
npm install  --legacy-peer-deps
```

After running this command you can start running the frontend unit tests by running the following command:

```sh
npm run test
```

To generate a frontend code coverage report, which will be available to view in the folder location frontend/coverage/cobertura-coverage.xml, run the following command:

```sh
npm run test -- --coverage --coverageDirectory=./coverage --coverageReporters=cobertura
```

## MongoDB

The application uses mongoDB as the database. If you decide to spin up the microservices individually, you will still need to have a mongoDB instance running. There are many ways to install mongoDB; for example, you can install it on your local machine or use docker to spin up a mongoDB container.

This instance will need to be set up with credentials that match the configuration in the application. If not, you can change the environment variables in the docker-compose file and the microservice's configuration to match your mongoDB instance.

#### spin up MongoDB without docker-compose:

```sh
docker run --name mongodb -d -p 27017:27017 -v mongodbdata:/data/db -e MONGO_INITDB_ROOT_USERNAME=root MONGO_INITDB_ROOT_PASSWORD=cfgmla23 mongo:latest
```

#### Spin up MongoDB with docker-compose:

```sh
docker-compose up mongodb
```

##### Connect to MongoDB

```

mongosh -u root -p cfgmla23 --authenticationDatabase admin --host localhost --port 27017
```

## Development without using Docker-Compose

#### Running Node.js Activity Tracker

```sh
cd activity-tracking
npm install
nodemon server
```

#### Running Flask application

It is recommended that you use a Python virtual environment to avoid conflict with other Python projects. You can check which Python version is needed in the Dockerfile for each of the microservices.

##### Analytics

```sh
cd analytics
```

```
pip install -r requirements.txt
```

```
flask run -h localhost -p 5050
```

##### Goals

```sh
cd goals
```

```
pip install -r requirements.txt
```

```
flask run -h localhost -p 8000
```

#### Running Java application

```sh
cd authservice
./gradlew clean build
./gradlew bootRun
```

#### Start the Frontend

```sh
cd frontend
npm install
npm start
```

## Development in Github Codespaces

#### Starting a new Devcontainer

1. Click on "Code"
2. Switch to the "Codespaces" tab
3. Create new Codespace from main
   <img src="screenshots/codespaces.png" width="300"/>

4. Open Codespace in VS code for best experience:
   <img src="screenshots/codespaces2.png" width="300"/>

Walktrough:

https://docs.github.com/en/codespaces/developing-in-a-codespace/using-github-codespaces-in-visual-studio-code

#### Check needed packages are installed:

```sh
sh .devcontainer/check-installation.sh
```

expected output:

```
Checking installations...
node is /usr/local/bin/node
node is installed with version: v18.16.0
npm is /usr/local/bin/npm
npm is installed with version: 9.5.1
python3 is /usr/bin/python3
python3 is installed with version: Python 3.9.2
pip3 is /usr/bin/pip3
pip3 is installed with version: pip 20.3.4 from /usr/lib/python3/dist-packages/pip (python 3.9)
gradle is /usr/bin/gradle
gradle is installed with version:
------------------------------------------------------------
Gradle 4.4.1
------------------------------------------------------------
......
Done checking installations.
```

if you're missing any version, please contact your course administrator.

## Deployment

The application is containerized using Docker and can be deployed on any platform that supports Docker containers. For AWS deployment, a GitHub Actions pipeline is configured for CI/CD.
