from typing import cast
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from .models import CustomUser
from .serializers import UserSerializer

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        data = request.data.copy()

        # Role is assigned during registration based on the dropdown selection.
        # Allowed values are limited to prevent privilege escalation.
        requested_role = (data.get('role') or '').upper().strip()
        allowed_roles = {'USER', 'WORKER', 'ADMIN'}
        data['role'] = requested_role if requested_role in allowed_roles else 'USER'

        serializer = UserSerializer(data=data)
        if serializer.is_valid():
            user = cast(CustomUser, serializer.save())
            refresh = RefreshToken.for_user(user)
            return Response(
                {
                    'user': serializer.data,
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserRoleView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        return Response({'role': request.user.role}, status=status.HTTP_200_OK)

class UserListView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        if not request.user.is_superuser and request.user.role != 'ADMIN':
            return Response({"error": "Only admins can view the user database."}, status=status.HTTP_403_FORBIDDEN)
        users = CustomUser.objects.all().values(
            'id', 'username', 'first_name', 'last_name', 'email', 'date_joined', 'role'
        ).order_by('-date_joined')
        return Response(list(users), status=status.HTTP_200_OK)
