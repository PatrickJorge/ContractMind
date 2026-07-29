FROM mcr.microsoft.com/dotnet/sdk:8.0-alpine AS build
WORKDIR /src

COPY ["ContractMind.Api.csproj", "./"]
RUN dotnet restore "./ContractMind.Api.csproj"

COPY . .
RUN dotnet build "ContractMind.Api.csproj" -c Release -o /app/build
RUN dotnet publish "ContractMind.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS final
WORKDIR /app
COPY --from=build /app/publish .

# Variáveis necessárias para rodar no Render (Alpine) sem dar Segfault
ENV DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1
ENV ASPNETCORE_URLS=http://+:10000
EXPOSE 10000

ENTRYPOINT ["dotnet", "ContractMind.Api.dll"]
