FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["ContractMind.Api.csproj", "./"]
RUN dotnet restore "./ContractMind.Api.csproj"

COPY . .
RUN dotnet build "ContractMind.Api.csproj" -c Release -o /app/build
RUN dotnet publish "ContractMind.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ContractMind.Api.dll"]
