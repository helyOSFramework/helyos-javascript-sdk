import { ApolloClient } from "apollo-client";
import gql from "graphql-tag";

export class STREAM_MESSAGES {
    public fetching: boolean;
    private _client: ApolloClient<any>;
    private _socket;

    constructor(client, socket) {
        this._client = client;
        this._socket = socket;
    }

    send(agentId: number, body: string, metadata: any = {}): Promise<any> {
        const QUERY_FUNTCION = "sendAgentStreamMessage";

        const MUTATION = gql`
            mutation ${QUERY_FUNTCION}($postMessage: SendAgentStreamMessageInput!) {
                ${QUERY_FUNTCION}(input: $postMessage) {
                    clientMutationId
                    success
                }
            }
        `;

        const postMessage = {
            clientMutationId: "not_used",
            agentId,
            body,
            metadata,
        };

        return this._client
            .mutate({
                mutation: MUTATION,
                variables: { postMessage },
            })
            .then((response) => response.data[QUERY_FUNTCION])
            .catch((e) => {
                console.log(e);
                return e;
            });
    }
}