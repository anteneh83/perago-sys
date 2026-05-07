import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Position } from "@/types/position";

export const positionApi = createApi({
  reducerPath: "positionApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),
  tagTypes: ["Positions"],
  endpoints: (builder) => ({
    getPositions: builder.query<Position[], void>({
      query: () => ({ url: "/positions" }),
      transformResponse: (response: Record<string, Omit<Position, "id">> | null) =>
        response
          ? Object.entries(response).map(([id, value]) => ({ id, ...value }))
          : [],
      providesTags: ["Positions"],
    }),

    addPosition: builder.mutation<Position, Omit<Position, "id">>({
      query: (body) => ({
        url: "/positions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Positions"],
    }),

    updatePosition: builder.mutation<Position, Position>({
      query: ({ id, ...body }) => ({
        url: `/positions/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Positions"],
    }),

    deletePosition: builder.mutation<Position, string>({
      query: (id) => ({
        url: `/positions/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Positions"],
    }),
  }),
});

export const {
  useGetPositionsQuery,
  useAddPositionMutation,
  useUpdatePositionMutation,
  useDeletePositionMutation,
} = positionApi;
