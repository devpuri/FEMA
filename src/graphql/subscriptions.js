/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const onCreateMessage = /* GraphQL */ `
  subscription OnCreateMessage(
    $filter: ModelSubscriptionMessageFilterInput
    $username: String
  ) {
    onCreateMessage(filter: $filter, username: $username) {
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
export const onUpdateMessage = /* GraphQL */ `
  subscription OnUpdateMessage(
    $filter: ModelSubscriptionMessageFilterInput
    $username: String
  ) {
    onUpdateMessage(filter: $filter, username: $username) {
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
export const onDeleteMessage = /* GraphQL */ `
  subscription OnDeleteMessage(
    $filter: ModelSubscriptionMessageFilterInput
    $username: String
  ) {
    onDeleteMessage(filter: $filter, username: $username) {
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
