FROM mcr.microsoft.com/dotnet/sdk:8.0-bookworm-slim AS build
WORKDIR /src

COPY ["ContractMind.Api.csproj", "./"]
RUN dotnet restore "./ContractMind.Api.csproj"

COPY . .
RUN dotnet build "ContractMind.Api.csproj" -c Release -o /app/build
RUN dotnet publish "ContractMind.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0-bookworm-slim AS final
WORKDIR /app
COPY --from=build /app/publish .

# Render free tier: porta 10000 e modo de economia de memória para evitar OOM/Segfault
ENV ASPNETCORE_URLS=http://+:10000
ENV DOTNET_GCConserveMemory=9
ENV DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=false
EXPOSE 10000

ENTRYPOINT ["dotnet", "ContractMind.Api.dll"]

