/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getMessage = /* GraphQL */ `
  query GetMessage($id: ID!) {
    getMessage(id: $id) {
      id
      eventType
      firstName
      lastName
      userName
      email
      password
      sources
      city
      state
      lookUp
      completedAdvances
      contactNumber
      ninetyCharMessage
      threeSixtyCharMessage
      createdAt
      updatedAt
      username
    }
  }
`;
export const listMessages = /* GraphQL */ `
  query ListMessages(
    $filter: ModelMessageFilterInput
    $limit: Int
    $nextToken: String
  ) {
    listMessages(filter: $filter, limit: $limit, nextToken: $nextToken) {
      items {
        id
        eventType
        firstName
        lastName
        userName
        email
        password
        sources
        city
        state
        lookUp
        completedAdvances
        contactNumber
        ninetyCharMessage
        threeSixtyCharMessage
        createdAt
        updatedAt
        username
      }
      nextToken
    }
  }
`;
export const msgsByUsername = /* GraphQL */ `
  query MsgsByUsername(
    $userName: String!
    $sortDirection: ModelSortDirection
    $filter: ModelMessageFilterInput
    $limit: Int
    $nextToken: String
  ) {
    msgsByUsername(
      userName: $userName
      sortDirection: $sortDirection
      filter: $filter
      limit: $limit
      nextToken: $nextToken
    ) {
      items {
        id
        eventType
        firstName
        lastName
        userName
        email
        password
        sources
        city
        state
        lookUp
        completedAdvances
        contactNumber
        ninetyCharMessage
        threeSixtyCharMessage
        createdAt
        updatedAt
        username
      }
      nextToken
    }
  }
`;
